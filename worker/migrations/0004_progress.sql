CREATE TABLE progress (
  profile_id     TEXT NOT NULL REFERENCES child_profiles(id) ON DELETE CASCADE,
  game_id        TEXT NOT NULL,
  level          TEXT,
  stars          INTEGER,
  score          INTEGER,
  minutes_played REAL NOT NULL DEFAULT 0,
  words_met      TEXT,
  words_mastered TEXT,
  last_played_at TEXT,
  updated_at     TEXT NOT NULL,
  PRIMARY KEY (profile_id, game_id)
);
CREATE INDEX progress_profile ON progress(profile_id);
