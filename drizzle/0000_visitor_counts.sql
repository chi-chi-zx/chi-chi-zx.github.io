CREATE TABLE IF NOT EXISTS visitor_counts (
  country TEXT PRIMARY KEY CHECK (length(country) = 2),
  views INTEGER NOT NULL DEFAULT 0 CHECK (views >= 0)
);
