ALTER TABLE public.game_state ADD COLUMN IF NOT EXISTS faceoff_players text[] NOT NULL DEFAULT '{}';
ALTER TABLE public.game_state ADD COLUMN IF NOT EXISTS faceoff_index integer NOT NULL DEFAULT 0;
ALTER TABLE public.game_state ADD COLUMN IF NOT EXISTS faceoff_revealed boolean NOT NULL DEFAULT false;