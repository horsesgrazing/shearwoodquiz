CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

CREATE TABLE public.quiz_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash text NOT NULL UNIQUE,
  player_name text NOT NULL,
  is_host boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);
GRANT ALL ON public.quiz_sessions TO service_role;
ALTER TABLE public.quiz_sessions ENABLE ROW LEVEL SECURITY;
CREATE INDEX quiz_sessions_player_name_idx ON public.quiz_sessions (player_name);
CREATE INDEX quiz_sessions_expires_at_idx ON public.quiz_sessions (expires_at);

CREATE TABLE public.host_credentials (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  password_hash text NOT NULL
);
GRANT ALL ON public.host_credentials TO service_role;
ALTER TABLE public.host_credentials ENABLE ROW LEVEL SECURITY;
INSERT INTO public.host_credentials (password_hash) VALUES
  ('$2b$12$5Te09TFEOQMY4ACsSXVOS.9MF7CLITKsvInNUiuwbneh51X4TkbVe');

CREATE OR REPLACE FUNCTION public.quiz_token_hash(p_token text)
RETURNS text
LANGUAGE sql
IMMUTABLE
STRICT
SET search_path = public, extensions
AS $$
  SELECT encode(extensions.digest(p_token, 'sha256'), 'hex');
$$;

CREATE OR REPLACE FUNCTION public.quiz_session_name(p_token text, p_is_host boolean DEFAULT false)
RETURNS text
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_name text;
BEGIN
  SELECT s.player_name INTO v_name
  FROM public.quiz_sessions s
  WHERE s.token_hash = public.quiz_token_hash(p_token)
    AND s.is_host = p_is_host
    AND s.expires_at > now();

  IF v_name IS NULL THEN
    RAISE EXCEPTION 'Your quiz session has expired. Please join again.' USING ERRCODE = '42501';
  END IF;
  RETURN v_name;
END;
$$;

CREATE OR REPLACE FUNCTION public.host_login(p_password text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_hash text;
  v_token text;
BEGIN
  IF p_password IS NULL OR length(p_password) = 0 OR length(p_password) > 128 THEN
    RAISE EXCEPTION 'Enter a valid host password.' USING ERRCODE = '22023';
  END IF;

  SELECT h.password_hash INTO v_hash FROM public.host_credentials h WHERE h.id = true;
  IF v_hash IS NULL OR extensions.crypt(p_password, v_hash) <> v_hash THEN
    RAISE EXCEPTION 'Incorrect host password.' USING ERRCODE = '42501';
  END IF;

  v_token := encode(extensions.gen_random_bytes(32), 'hex');
  INSERT INTO public.quiz_sessions (token_hash, player_name, is_host, expires_at)
  VALUES (public.quiz_token_hash(v_token), 'Geoff', true, now() + interval '7 days');
  RETURN v_token;
END;
$$;

CREATE OR REPLACE FUNCTION public.join_quiz(
  p_name text,
  p_avatar text,
  p_existing_token text DEFAULT NULL
)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_token text;
  v_session_name text;
BEGIN
  IF p_name IS NULL OR length(trim(p_name)) = 0 OR length(p_name) > 40 OR length(coalesce(p_avatar, '')) > 2000 THEN
    RAISE EXCEPTION 'Invalid player details.' USING ERRCODE = '22023';
  END IF;

  IF p_name = 'Geoff' THEN
    PERFORM public.quiz_session_name(p_existing_token, true);
    INSERT INTO public.players (name, avatar, last_seen_at)
    VALUES (p_name, p_avatar, now())
    ON CONFLICT (name) DO UPDATE SET avatar = EXCLUDED.avatar, last_seen_at = now();
    RETURN p_existing_token;
  END IF;

  IF p_name NOT IN ('Neil', 'Nicky', 'Danny', 'Sadie', 'Amy', 'Brad', 'Mari', 'Ray', 'Emma', 'Emily', 'Ray Jr') THEN
    RAISE EXCEPTION 'Choose a player from the list.' USING ERRCODE = '22023';
  END IF;

  IF p_existing_token IS NOT NULL THEN
    SELECT s.player_name INTO v_session_name
    FROM public.quiz_sessions s
    WHERE s.token_hash = public.quiz_token_hash(p_existing_token)
      AND s.is_host = false
      AND s.expires_at > now();

    IF v_session_name IS NOT NULL THEN
      IF v_session_name <> p_name THEN
        RAISE EXCEPTION 'This session belongs to another player.' USING ERRCODE = '42501';
      END IF;
      INSERT INTO public.players (name, avatar, last_seen_at)
      VALUES (p_name, p_avatar, now())
      ON CONFLICT (name) DO UPDATE SET avatar = EXCLUDED.avatar, last_seen_at = now();
      RETURN p_existing_token;
    END IF;
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.quiz_sessions s
    JOIN public.players p ON p.name = s.player_name
    WHERE s.player_name = p_name
      AND s.is_host = false
      AND s.expires_at > now()
      AND p.last_seen_at >= now() - interval '5 minutes'
  ) THEN
    RAISE EXCEPTION 'This player is active on another device. Please choose your own name.' USING ERRCODE = '42501';
  END IF;

  DELETE FROM public.quiz_sessions s
  WHERE s.player_name = p_name AND s.is_host = false;

  v_token := encode(extensions.gen_random_bytes(32), 'hex');
  INSERT INTO public.quiz_sessions (token_hash, player_name, is_host, expires_at)
  VALUES (public.quiz_token_hash(v_token), p_name, false, now() + interval '7 days');
  INSERT INTO public.players (name, avatar, last_seen_at)
  VALUES (p_name, p_avatar, now())
  ON CONFLICT (name) DO UPDATE SET avatar = EXCLUDED.avatar, last_seen_at = now();
  RETURN v_token;
END;
$$;

CREATE OR REPLACE FUNCTION public.player_heartbeat(p_token text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_name text;
BEGIN
  v_name := public.quiz_session_name(p_token, false);
  UPDATE public.players p SET last_seen_at = now() WHERE p.name = v_name;
END;
$$;

CREATE OR REPLACE FUNCTION public.submit_quiz_answer(
  p_token text,
  p_question_id integer,
  p_selected_option text,
  p_is_correct boolean,
  p_points integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_name text;
  v_game public.game_state%ROWTYPE;
BEGIN
  v_name := public.quiz_session_name(p_token, false);
  IF p_question_id IS NULL OR p_question_id < 1 OR p_question_id > 1006
    OR p_selected_option IS NULL OR length(p_selected_option) = 0 OR length(p_selected_option) > 500
    OR p_is_correct IS NULL OR p_points IS NULL OR p_points < 0 OR p_points > 8
    OR (NOT p_is_correct AND p_points <> 0) THEN
    RAISE EXCEPTION 'Invalid answer.' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_game FROM public.game_state g WHERE g.id = 1;
  IF p_question_id > 1000 THEN
    IF v_game.status <> 'faceoff' OR NOT (v_name = ANY(v_game.faceoff_players))
      OR p_question_id <> 1001 + v_game.faceoff_index THEN
      RAISE EXCEPTION 'This face-off question is not accepting answers.' USING ERRCODE = '42501';
    END IF;
    IF p_points <> 0 THEN
      RAISE EXCEPTION 'Face-off answers do not change the main score.' USING ERRCODE = '22023';
    END IF;
  ELSE
    IF v_game.status NOT IN ('live', 'bonus') OR NOT v_game.question_revealed THEN
      RAISE EXCEPTION 'This question is not accepting answers.' USING ERRCODE = '42501';
    END IF;
    IF (v_game.status = 'live' AND p_question_id <> v_game.current_question_index + 1)
      OR (v_game.status = 'bonus' AND p_question_id <> 61 + v_game.current_question_index) THEN
      RAISE EXCEPTION 'This question is no longer accepting answers.' USING ERRCODE = '42501';
    END IF;
  END IF;

  IF EXISTS (SELECT 1 FROM public.answers a WHERE a.player_name = v_name AND a.question_id = p_question_id) THEN
    RAISE EXCEPTION 'You have already answered this question.' USING ERRCODE = '23505';
  END IF;

  INSERT INTO public.answers (player_name, question_id, selected_option, is_correct)
  VALUES (v_name, p_question_id, p_selected_option, p_is_correct);

  IF p_points > 0 THEN
    UPDATE public.players p SET score = p.score + p_points WHERE p.name = v_name;
  END IF;
  RETURN p_is_correct;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_my_answers(p_token text)
RETURNS SETOF public.answers
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_name text;
BEGIN
  v_name := public.quiz_session_name(p_token, false);
  RETURN QUERY
  SELECT a.* FROM public.answers a WHERE a.player_name = v_name ORDER BY a.answered_at, a.id;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_faceoff_answers(p_token text DEFAULT NULL)
RETURNS TABLE (player_name text, question_id integer, selected_option text, is_correct boolean)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_name text;
  v_last_visible integer;
BEGIN
  IF p_token IS NOT NULL THEN
    v_name := public.quiz_session_name(p_token, false);
  END IF;

  SELECT 1000 + g.faceoff_index + CASE WHEN g.faceoff_revealed OR g.status = 'champion' THEN 1 ELSE 0 END
  INTO v_last_visible
  FROM public.game_state g WHERE g.id = 1;

  RETURN QUERY
  SELECT a.player_name, a.question_id, a.selected_option, a.is_correct
  FROM public.answers a
  WHERE a.question_id > 1000
    AND (a.question_id <= v_last_visible OR (v_name IS NOT NULL AND a.player_name = v_name))
  ORDER BY a.answered_at, a.id;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_answer_count(p_question_id integer)
RETURNS integer
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  IF p_question_id IS NULL OR p_question_id < 1 OR p_question_id > 1006 THEN
    RAISE EXCEPTION 'Invalid question.' USING ERRCODE = '22023';
  END IF;
  RETURN (SELECT count(*)::integer FROM public.answers a WHERE a.question_id = p_question_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.host_action(
  p_token text,
  p_action text,
  p_current_index integer DEFAULT NULL,
  p_finalists text[] DEFAULT NULL,
  p_faceoff_index integer DEFAULT NULL
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  PERFORM public.quiz_session_name(p_token, true);

  CASE p_action
    WHEN 'start_game' THEN
      UPDATE public.game_state SET status = 'live', current_question_index = 0, question_revealed = true, updated_at = now() WHERE id = 1;
    WHEN 'reveal_question' THEN
      UPDATE public.game_state SET question_revealed = true, updated_at = now() WHERE id = 1;
    WHEN 'next_question' THEN
      IF p_current_index IS NULL OR p_current_index < 0 OR p_current_index >= 59 THEN
        RAISE EXCEPTION 'Invalid question position.' USING ERRCODE = '22023';
      END IF;
      UPDATE public.game_state SET current_question_index = p_current_index + 1, question_revealed = true, updated_at = now() WHERE id = 1;
    WHEN 'previous_question' THEN
      IF p_current_index IS NULL OR p_current_index <= 0 OR p_current_index > 59 THEN
        RAISE EXCEPTION 'Invalid question position.' USING ERRCODE = '22023';
      END IF;
      UPDATE public.game_state SET current_question_index = p_current_index - 1, question_revealed = true, updated_at = now() WHERE id = 1;
    WHEN 'end_game' THEN
      UPDATE public.game_state SET status = 'finished', updated_at = now() WHERE id = 1;
    WHEN 'reset_scores' THEN
      UPDATE public.players SET score = 0 WHERE name <> 'Geoff';
    WHEN 'hard_reset' THEN
      DELETE FROM public.answers WHERE question_id > 0;
      UPDATE public.players SET score = 0 WHERE name <> 'Geoff';
      UPDATE public.game_state SET status = 'lobby', current_question_index = 0, faceoff_players = '{}', faceoff_index = 0, faceoff_revealed = false, question_revealed = false, updated_at = now() WHERE id = 1;
    WHEN 'faceoff_start' THEN
      IF p_finalists IS NULL OR array_length(p_finalists, 1) <> 2 OR p_finalists[1] = p_finalists[2]
        OR p_finalists[1] = 'Geoff' OR p_finalists[2] = 'Geoff' THEN
        RAISE EXCEPTION 'Choose two different contestants.' USING ERRCODE = '22023';
      END IF;
      DELETE FROM public.answers WHERE question_id > 1000;
      UPDATE public.game_state SET status = 'faceoff', faceoff_players = p_finalists, faceoff_index = 0, faceoff_revealed = false, updated_at = now() WHERE id = 1;
    WHEN 'faceoff_go_to' THEN
      IF p_faceoff_index IS NULL OR p_faceoff_index < 0 OR p_faceoff_index > 5 THEN
        RAISE EXCEPTION 'Invalid face-off question.' USING ERRCODE = '22023';
      END IF;
      UPDATE public.game_state SET faceoff_index = p_faceoff_index, faceoff_revealed = false, updated_at = now() WHERE id = 1;
    WHEN 'faceoff_reveal' THEN
      UPDATE public.game_state SET faceoff_revealed = true, updated_at = now() WHERE id = 1;
    WHEN 'crown' THEN
      UPDATE public.game_state SET status = 'champion', updated_at = now() WHERE id = 1;
    ELSE
      RAISE EXCEPTION 'Unknown host action.' USING ERRCODE = '22023';
  END CASE;
END;
$$;

REVOKE ALL ON FUNCTION public.quiz_token_hash(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.quiz_session_name(text, boolean) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.host_login(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.join_quiz(text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.player_heartbeat(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.submit_quiz_answer(text, integer, text, boolean, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_my_answers(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_faceoff_answers(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_answer_count(integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.host_action(text, text, integer, text[], integer) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.host_login(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.join_quiz(text, text, text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.player_heartbeat(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.submit_quiz_answer(text, integer, text, boolean, integer) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_my_answers(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_faceoff_answers(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_answer_count(integer) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.host_action(text, text, integer, text[], integer) TO anon, authenticated;

DROP POLICY "Anyone can delete players" ON public.players;
DROP POLICY "Anyone can update players" ON public.players;
DROP POLICY "Anyone can insert players" ON public.players;
DROP POLICY "Anyone can read players" ON public.players;
DROP POLICY "Anyone can delete answers" ON public.answers;
DROP POLICY "Anyone can insert answers" ON public.answers;
DROP POLICY "Anyone can read answers" ON public.answers;
DROP POLICY "Anyone can update game_state" ON public.game_state;
DROP POLICY "Anyone can insert game_state" ON public.game_state;
DROP POLICY "Anyone can read game_state" ON public.game_state;

REVOKE INSERT, UPDATE, DELETE ON public.players FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.game_state FROM anon, authenticated;
REVOKE ALL ON public.answers FROM anon, authenticated;
REVOKE ALL ON public.quiz_sessions FROM anon, authenticated;
REVOKE ALL ON public.host_credentials FROM anon, authenticated;
GRANT SELECT ON public.players, public.game_state TO anon, authenticated;

CREATE POLICY "Public can read the current game" ON public.game_state
  FOR SELECT TO anon, authenticated USING (id = 1);
CREATE POLICY "Public can read active contestants" ON public.players
  FOR SELECT TO anon, authenticated
  USING (name <> 'Geoff' AND last_seen_at >= now() - interval '5 minutes');
