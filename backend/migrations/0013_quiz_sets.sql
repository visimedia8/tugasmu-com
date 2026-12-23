-- 0013_quiz_sets.sql
CREATE TABLE IF NOT EXISTS quiz_sets (
  id              TEXT PRIMARY KEY,
  short_code      TEXT NOT NULL UNIQUE,
  user_id         TEXT NOT NULL,
  title           TEXT NOT NULL,
  jenjang         TEXT NOT NULL,
  kelas           TEXT,
  kurikulum       TEXT NOT NULL DEFAULT 'merdeka',
  mata_pelajaran  TEXT,
  preset_role     TEXT NOT NULL DEFAULT 'siswa', -- 'siswa' | 'guru' | 'ortu'
  questions_json  TEXT NOT NULL,                 -- JSON array of QuestionItem
  kisi_kisi_json  TEXT,                          -- JSON array of KisiItem (nullable)
  settings_json   TEXT NOT NULL DEFAULT '{}',    -- { exam_mode, shuffle, time_limit_min, show_answers_after, max_participants, require_unique_name, school_header }
  status          TEXT NOT NULL DEFAULT 'active', -- 'active' | 'closed' | 'archived'
  play_count      INTEGER NOT NULL DEFAULT 0,
  created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_quiz_sets_user_created
  ON quiz_sets (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_sets_code
  ON quiz_sets (short_code);

CREATE TABLE IF NOT EXISTS quiz_attempts (
  id                TEXT PRIMARY KEY,
  quiz_id           TEXT NOT NULL,
  participant_name  TEXT NOT NULL,
  participant_class TEXT,
  user_id           TEXT,                        -- nullable (guest allowed)
  answers_json      TEXT NOT NULL,               -- JSON map { "1": "A", "2": "C" }
  score             INTEGER NOT NULL DEFAULT 0,  -- jumlah benar pilgan
  max_score         INTEGER NOT NULL DEFAULT 0,  -- total soal pilgan
  percentage        INTEGER NOT NULL DEFAULT 0,
  duration_sec      INTEGER NOT NULL DEFAULT 0,
  submitted_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (quiz_id) REFERENCES quiz_sets(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_quiz_submitted
  ON quiz_attempts (quiz_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user
  ON quiz_attempts (user_id, submitted_at DESC);
