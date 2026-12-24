ALTER TABLE public.game_state
  ADD COLUMN IF NOT EXISTS answer_revealed boolean NOT NULL DEFAULT false;

ALTER TABLE public.answers
  ADD COLUMN IF NOT EXISTS points_awarded boolean NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS answers_question_id_idx ON public.answers (question_id);
CREATE INDEX IF NOT EXISTS answers_player_question_idx ON public.answers (player_name, question_id);

CREATE TABLE public.quiz_question_keys (
  question_id integer PRIMARY KEY,
  correct_option text,
  correct_value numeric,
  scored boolean NOT NULL DEFAULT true
);
GRANT ALL ON public.quiz_question_keys TO service_role;
ALTER TABLE public.quiz_question_keys ENABLE ROW LEVEL SECURITY;

INSERT INTO public.quiz_question_keys (question_id, correct_option, correct_value, scored) VALUES
  (1, 'B', NULL, true),
  (2, 'A', NULL, true),
  (3, 'C', NULL, true),
  (4, 'D', NULL, true),
  (5, 'B', NULL, true),
  (6, 'C', NULL, true),
  (7, 'C', NULL, true),
  (8, 'C', NULL, true),
  (9, 'B', NULL, true),
  (10, 'B', NULL, true),
  (11, 'B', NULL, true),
  (12, 'B', NULL, true),
  (13, 'B', NULL, true),
  (14, 'A', NULL, true),
  (15, 'C', NULL, true),
  (16, 'C', NULL, true),
  (17, 'A', NULL, true),
  (18, 'A', NULL, true),
  (19, 'B', NULL, true),
  (20, 'C', NULL, true),
  (21, 'C', NULL, true),
  (22, 'B', NULL, true),
  (23, 'D', NULL, true),
  (24, 'A', NULL, true),
  (25, 'C', NULL, true),
  (26, 'B', NULL, true),
  (27, 'D', NULL, true),
  (28, 'A', NULL, true),
  (29, 'C', NULL, true),
  (30, 'B', NULL, true),
  (31, 'B', NULL, true),
  (32, 'C', NULL, true),
  (33, 'B', NULL, true),
  (34, 'B', NULL, true),
  (35, 'A', NULL, true),
  (36, 'B', NULL, true),
  (37, 'A', NULL, true),
  (38, 'C', NULL, true),
  (39, 'D', NULL, true),
  (40, 'C', NULL, true),
  (41, 'B', NULL, true),
  (42, 'A', NULL, true),
  (43, 'A', NULL, true),
  (44, 'D', NULL, true),
  (45, 'C', NULL, true),
  (46, 'B', NULL, true),
  (47, 'C', NULL, true),
  (48, 'C', NULL, true),
  (49, 'A', NULL, true),
  (50, 'B', NULL, true),
  (51, 'B', NULL, true),
  (52, 'C', NULL, true),
  (53, 'A', NULL, true),
  (54, 'D', NULL, true),
  (55, 'B', NULL, true),
  (56, 'C', NULL, true),
  (57, 'A', NULL, true),
  (58, 'D', NULL, true),
  (59, 'B', NULL, true),
  (60, 'C', NULL, true),
  (61, 'B', NULL, true),
  (62, 'C', NULL, true),
  (63, 'B', NULL, true),
  (64, 'B', NULL, true),
  (65, 'C', NULL, true),
  (66, 'B', NULL, true),
  (67, 'A', NULL, true),
  (68, 'B', NULL, true),
  (69, 'C', NULL, true),
  (70, 'B', NULL, true),
  (71, 'B', NULL, false),
  (1001, 'B', NULL, false),
  (1002, 'C', NULL, false),
  (1003, 'A', NULL, false),
  (1004, 'D', NULL, false),
  (1005, 'C', NULL, false),
  (1011, 'D', NULL, false),
  (1012, 'B', NULL, false),
  (1013, 'A', NULL, false),
  (1014, 'C', NULL, false),
  (1015, 'B', NULL, false),
  (1101, NULL, 5895, false),
  (1102, NULL, 269.1, false),
  (1103, NULL, 384400, false),
  (1104, NULL, 236, false),
  (1105, NULL, 50.45, false),
  (1106, NULL, 40075, false),
  (1107, NULL, 828, false),
  (1108, NULL, 21196, false),
  (1109, NULL, 154, false),
  (1110, NULL, 10080, false)
ON CONFLICT (question_id) DO UPDATE SET
  correct_option = EXCLUDED.correct_option,
  correct_value = EXCLUDED.correct_value,
  scored = EXCLUDED.scored;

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
  v_key public.quiz_question_keys%ROWTYPE;
  v_correct boolean;
  v_expected_id integer;
BEGIN
  v_name := public.quiz_session_name(p_token, false);

  IF p_question_id IS NULL OR p_question_id < 1 OR p_question_id > 1110
    OR p_selected_option IS NULL OR length(trim(p_selected_option)) = 0 OR length(p_selected_option) > 500
    OR p_points IS NULL OR p_points <> 0 THEN
    RAISE EXCEPTION 'Invalid answer.' USING ERRCODE = '22023';
  END IF;

  SELECT * INTO v_game FROM public.game_state g WHERE g.id = 1;
  SELECT * INTO v_key FROM public.quiz_question_keys k WHERE k.question_id = p_question_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Unknown question.' USING ERRCODE = '22023';
  END IF;

  IF p_question_id BETWEEN 1101 AND 1110 THEN
    IF v_game.status <> 'faceoff' OR v_game.faceoff_index < 10
      OR NOT (v_name = ANY(v_game.faceoff_players))
      OR p_question_id <> v_game.faceoff_index + 1091 THEN
      RAISE EXCEPTION 'This knockout question is not accepting answers.' USING ERRCODE = '42501';
    END IF;
    IF trim(p_selected_option) !~ '^[+-]?[0-9]+(\.[0-9]+)?$' THEN
      RAISE EXCEPTION 'Enter a numerical answer.' USING ERRCODE = '22023';
    END IF;
    v_correct := false;
  ELSIF p_question_id > 1000 THEN
    IF v_game.status <> 'faceoff' OR v_game.faceoff_index >= 10
      OR NOT (v_name = ANY(v_game.faceoff_players)) THEN
      RAISE EXCEPTION 'This face-off question is not accepting answers.' USING ERRCODE = '42501';
    END IF;
    v_expected_id := CASE WHEN v_game.faceoff_index % 2 = 0
      THEN 1001 + floor(v_game.faceoff_index / 2)::integer
      ELSE 1011 + floor(v_game.faceoff_index / 2)::integer
    END;
    IF p_question_id <> v_expected_id OR v_game.faceoff_revealed THEN
      RAISE EXCEPTION 'Wait for your turn to answer.' USING ERRCODE = '42501';
    END IF;
    v_correct := v_key.correct_option = p_selected_option;
  ELSE
    IF v_game.status = 'live' THEN
      v_expected_id := v_game.current_question_index + 1;
    ELSIF v_game.status = 'bonus' THEN
      v_expected_id := 71;
    ELSE
      RAISE EXCEPTION 'This question is not accepting answers.' USING ERRCODE = '42501';
    END IF;
    IF p_question_id <> v_expected_id OR NOT v_game.question_revealed OR v_game.answer_revealed THEN
      RAISE EXCEPTION 'This question is no longer accepting answers.' USING ERRCODE = '42501';
    END IF;
    v_correct := v_key.correct_option = p_selected_option;
  END IF;

  IF EXISTS (SELECT 1 FROM public.answers a WHERE a.player_name = v_name AND a.question_id = p_question_id) THEN
    RAISE EXCEPTION 'You have already answered this question.' USING ERRCODE = '23505';
  END IF;

  INSERT INTO public.answers (player_name, question_id, selected_option, is_correct, points_awarded)
  VALUES (v_name, p_question_id, trim(p_selected_option), v_correct, false);
  RETURN v_correct;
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
  v_is_host boolean := false;
  v_game public.game_state%ROWTYPE;
BEGIN
  IF p_token IS NOT NULL THEN
    SELECT s.player_name, s.is_host INTO v_name, v_is_host
    FROM public.quiz_sessions s
    WHERE s.token_hash = public.quiz_token_hash(p_token) AND s.expires_at > now();
    IF NOT FOUND THEN
      RAISE EXCEPTION 'Your quiz session has expired. Please join again.' USING ERRCODE = '42501';
    END IF;
  END IF;

  SELECT * INTO v_game FROM public.game_state g WHERE g.id = 1;

  RETURN QUERY
  SELECT a.player_name, a.question_id, a.selected_option, a.is_correct
  FROM public.answers a
  WHERE a.question_id > 1000
    AND (
      v_is_host
      OR (v_name IS NOT NULL AND a.player_name = v_name)
      OR v_game.status = 'champion'
      OR CASE
        WHEN a.question_id BETWEEN 1001 AND 1005 THEN
          v_game.faceoff_index < 10 AND (
            a.question_id - 1001 < floor(v_game.faceoff_index / 2)::integer
            OR (a.question_id - 1001 = floor(v_game.faceoff_index / 2)::integer AND v_game.faceoff_revealed)
          )
        WHEN a.question_id BETWEEN 1011 AND 1015 THEN
          v_game.faceoff_index < 10 AND (
            a.question_id - 1011 < floor(v_game.faceoff_index / 2)::integer
            OR (a.question_id - 1011 = floor(v_game.faceoff_index / 2)::integer AND v_game.faceoff_revealed)
          )
        WHEN a.question_id BETWEEN 1101 AND 1110 THEN
          v_game.faceoff_index >= 10 AND (
            a.question_id - 1101 < v_game.faceoff_index - 10
            OR (a.question_id - 1101 = v_game.faceoff_index - 10 AND v_game.faceoff_revealed)
          )
        ELSE false
      END
    )
  ORDER BY a.answered_at, a.id;
END;
$$;

CREATE OR REPLACE FUNCTION public.get_round_scores(p_round integer)
RETURNS TABLE (player_name text, round_score integer, total_score integer)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_game public.game_state%ROWTYPE;
BEGIN
  IF p_round IS NULL OR p_round < 1 OR p_round > 7 THEN
    RAISE EXCEPTION 'Invalid round.' USING ERRCODE = '22023';
  END IF;
  SELECT * INTO v_game FROM public.game_state g WHERE g.id = 1;
  IF v_game.status <> 'live' OR NOT v_game.answer_revealed
    OR v_game.current_question_index <> p_round * 10 - 1 THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT p.name,
    COALESCE(SUM(CASE WHEN a.is_correct THEN 1 ELSE 0 END), 0)::integer,
    p.score
  FROM public.players p
  LEFT JOIN public.answers a
    ON a.player_name = p.name
    AND a.question_id BETWEEN (p_round - 1) * 10 + 1 AND p_round * 10
    AND a.points_awarded
  WHERE p.name <> 'Geoff' AND p.last_seen_at >= now() - interval '5 minutes'
  GROUP BY p.name, p.score
  ORDER BY p.score DESC, p.name;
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
DECLARE
  v_game public.game_state%ROWTYPE;
  v_first_id integer;
  v_second_id integer;
BEGIN
  PERFORM public.quiz_session_name(p_token, true);

  CASE p_action
    WHEN 'start_game' THEN
      UPDATE public.game_state
      SET status = 'live', current_question_index = 0, question_revealed = false, answer_revealed = false, updated_at = now()
      WHERE id = 1;
    WHEN 'reveal_question' THEN
      UPDATE public.game_state SET question_revealed = true, updated_at = now()
      WHERE id = 1 AND status IN ('live', 'bonus');
    WHEN 'reveal_answer' THEN
      SELECT * INTO v_game FROM public.game_state g WHERE g.id = 1;
      IF v_game.status NOT IN ('live', 'bonus') OR NOT v_game.question_revealed THEN
        RAISE EXCEPTION 'Show the question before revealing its answer.' USING ERRCODE = '42501';
      END IF;
      IF v_game.status = 'live' THEN
        UPDATE public.players p SET score = p.score + 1
        WHERE EXISTS (
          SELECT 1 FROM public.answers a
          WHERE a.player_name = p.name
            AND a.question_id = v_game.current_question_index + 1
            AND a.is_correct AND NOT a.points_awarded
        );
        UPDATE public.answers a SET points_awarded = true
        WHERE a.question_id = v_game.current_question_index + 1 AND NOT a.points_awarded;
      END IF;
      UPDATE public.game_state SET answer_revealed = true, updated_at = now() WHERE id = 1;
    WHEN 'next_question' THEN
      IF p_current_index IS NULL OR p_current_index < 0 OR p_current_index >= 69 THEN
        RAISE EXCEPTION 'Invalid question position.' USING ERRCODE = '22023';
      END IF;
      UPDATE public.game_state
      SET current_question_index = p_current_index + 1, question_revealed = true, answer_revealed = false, updated_at = now()
      WHERE id = 1 AND status = 'live';
    WHEN 'previous_question' THEN
      IF p_current_index IS NULL OR p_current_index <= 0 OR p_current_index > 69 THEN
        RAISE EXCEPTION 'Invalid question position.' USING ERRCODE = '22023';
      END IF;
      UPDATE public.game_state
      SET current_question_index = p_current_index - 1, question_revealed = true, answer_revealed = false, updated_at = now()
      WHERE id = 1 AND status = 'live';
    WHEN 'end_game' THEN
      UPDATE public.game_state SET status = 'finished', updated_at = now() WHERE id = 1;
    WHEN 'bonus_start' THEN
      UPDATE public.game_state
      SET status = 'bonus', current_question_index = 70, question_revealed = false, answer_revealed = false, updated_at = now()
      WHERE id = 1;
    WHEN 'bonus_end' THEN
      UPDATE public.game_state
      SET status = 'finished', current_question_index = 69, question_revealed = false, answer_revealed = false, updated_at = now()
      WHERE id = 1 AND status = 'bonus';
    WHEN 'reset_scores' THEN
      UPDATE public.players SET score = 0 WHERE name <> 'Geoff';
    WHEN 'hard_reset' THEN
      DELETE FROM public.answers WHERE question_id > 0;
      UPDATE public.players SET score = 0 WHERE name <> 'Geoff';
      UPDATE public.game_state
      SET status = 'lobby', current_question_index = 0, faceoff_players = '{}', faceoff_index = 0,
        faceoff_revealed = false, question_revealed = false, answer_revealed = false, updated_at = now()
      WHERE id = 1;
    WHEN 'faceoff_start' THEN
      IF p_finalists IS NULL OR array_length(p_finalists, 1) <> 2 OR p_finalists[1] = p_finalists[2]
        OR p_finalists[1] = 'Geoff' OR p_finalists[2] = 'Geoff' THEN
        RAISE EXCEPTION 'Choose two different contestants.' USING ERRCODE = '22023';
      END IF;
      DELETE FROM public.answers WHERE question_id > 1000;
      UPDATE public.game_state
      SET status = 'faceoff', faceoff_players = p_finalists, faceoff_index = 0,
        faceoff_revealed = false, answer_revealed = false, updated_at = now()
      WHERE id = 1;
    WHEN 'faceoff_go_to' THEN
      IF p_faceoff_index IS NULL OR p_faceoff_index < 0 OR p_faceoff_index > 19 THEN
        RAISE EXCEPTION 'Invalid face-off question.' USING ERRCODE = '22023';
      END IF;
      UPDATE public.game_state SET faceoff_index = p_faceoff_index, faceoff_revealed = false, updated_at = now() WHERE id = 1;
    WHEN 'faceoff_reveal' THEN
      SELECT * INTO v_game FROM public.game_state g WHERE g.id = 1;
      IF v_game.status <> 'faceoff' THEN
        RAISE EXCEPTION 'The finale is not active.' USING ERRCODE = '42501';
      END IF;
      IF v_game.faceoff_index < 10 THEN
        IF v_game.faceoff_index % 2 = 0 THEN
          RAISE EXCEPTION 'Both finalists must answer before the reveal.' USING ERRCODE = '42501';
        END IF;
        v_first_id := 1001 + floor(v_game.faceoff_index / 2)::integer;
        v_second_id := 1011 + floor(v_game.faceoff_index / 2)::integer;
      ELSE
        v_first_id := v_game.faceoff_index + 1091;
        v_second_id := v_first_id;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM public.answers a WHERE a.question_id = v_first_id AND a.player_name = v_game.faceoff_players[1])
        OR NOT EXISTS (SELECT 1 FROM public.answers a WHERE a.question_id = v_second_id AND a.player_name = v_game.faceoff_players[2]) THEN
        RAISE EXCEPTION 'Both finalists must lock in before the reveal.' USING ERRCODE = '42501';
      END IF;
      UPDATE public.game_state SET faceoff_revealed = true, updated_at = now() WHERE id = 1;
    WHEN 'crown' THEN
      UPDATE public.game_state SET status = 'champion', faceoff_revealed = true, updated_at = now() WHERE id = 1;
    ELSE
      RAISE EXCEPTION 'Unknown host action.' USING ERRCODE = '22023';
  END CASE;
END;
$$;

REVOKE ALL ON FUNCTION public.submit_quiz_answer(text, integer, text, boolean, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_faceoff_answers(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_round_scores(integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.host_action(text, text, integer, text[], integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON public.quiz_question_keys FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.submit_quiz_answer(text, integer, text, boolean, integer) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_faceoff_answers(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_round_scores(integer) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.host_action(text, text, integer, text[], integer) TO anon, authenticated;
