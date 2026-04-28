CREATE TABLE IF NOT EXISTS game_sessions (
  id TEXT PRIMARY KEY,
  game_state TEXT NOT NULL DEFAULT 'start',
  board JSONB NOT NULL DEFAULT '[]',
  winning_line JSONB DEFAULT NULL,
  show_bingo_modal BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
