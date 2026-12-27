-- Up Migration
ALTER TABLE follows ADD COLUMN mood_label text, ADD COLUMN mood_received_at timestamptz;
-- Down Migration
ALTER TABLE follows DROP COLUMN mood_label, DROP COLUMN mood_received_at;