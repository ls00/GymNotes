ALTER TABLE workout_plan_sets
    ADD COLUMN IF NOT EXISTS rest_seconds INTEGER CHECK (rest_seconds IS NULL OR rest_seconds >= 0),
    ADD COLUMN IF NOT EXISTS is_warmup BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS duration_seconds INTEGER CHECK (duration_seconds IS NULL OR duration_seconds >= 0);

ALTER TABLE workout_sets
    ADD COLUMN IF NOT EXISTS rest_seconds INTEGER CHECK (rest_seconds IS NULL OR rest_seconds >= 0),
    ADD COLUMN IF NOT EXISTS duration_seconds INTEGER CHECK (duration_seconds IS NULL OR duration_seconds >= 0);
