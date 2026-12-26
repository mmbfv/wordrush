-- The visitor counter's only table. Run once on the D1 database that is bound to the Pages project as DB.
-- WITHOUT ROWID keeps every count at one written row instead of two.
CREATE TABLE IF NOT EXISTS tally (
  day TEXT NOT NULL, source TEXT NOT NULL, event TEXT NOT NULL, game TEXT NOT NULL, n INTEGER NOT NULL,
  PRIMARY KEY (day, source, event, game)
) WITHOUT ROWID;
