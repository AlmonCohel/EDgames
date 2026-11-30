CREATE TABLE family_activity (
  profile_id TEXT NOT NULL REFERENCES child_profiles(id) ON DELETE CASCADE,
  event_id   TEXT NOT NULL,
  game_id    TEXT NOT NULL,
  played_at  TEXT NOT NULL,
  minutes    REAL NOT NULL,
  level      TEXT,
  outcome    TEXT CHECK (outcome IN ('retry', 'pass')),
  PRIMARY KEY (profile_id, event_id)
);
CREATE INDEX family_activity_dates ON family_activity(profile_id, played_at);
CREATE INDEX family_activity_levels ON family_activity(profile_id, game_id, level, played_at)
  WHERE outcome IS NOT NULL;
