CREATE TABLE child_profiles (
  id       TEXT PRIMARY KEY,
  user_id  TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nickname TEXT NOT NULL CHECK (length(nickname) BETWEEN 1 AND 24),
  avatar   TEXT NOT NULL CHECK (avatar IN ('fox', 'owl', 'frog', 'cat', 'bear', 'rabbit')),
  age_band TEXT NOT NULL CHECK (age_band IN ('3-5', '6-8', '9-11'))
);
CREATE INDEX child_profiles_user ON child_profiles(user_id);
