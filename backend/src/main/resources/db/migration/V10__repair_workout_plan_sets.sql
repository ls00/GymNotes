CREATE TABLE IF NOT EXISTS workout_plan_sets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workout_plan_id UUID NOT NULL REFERENCES workout_plans(id) ON DELETE CASCADE,
    exercise_id UUID NOT NULL REFERENCES exercises(id) ON DELETE RESTRICT,
    exercise_order INTEGER NOT NULL CHECK (exercise_order > 0),
    set_order INTEGER NOT NULL CHECK (set_order > 0),
    reps INTEGER NOT NULL CHECK (reps > 0),
    weight_kg NUMERIC(6, 2) NOT NULL CHECK (weight_kg >= 0)
);

ALTER TABLE workout_plan_sets
    ADD COLUMN IF NOT EXISTS technique VARCHAR(30) NOT NULL DEFAULT 'NORMAL',
    ADD COLUMN IF NOT EXISTS duration_minutes INTEGER,
    ADD COLUMN IF NOT EXISTS distance_km NUMERIC(7, 2);

ALTER TABLE workout_plan_sets
    DROP CONSTRAINT IF EXISTS workout_plan_sets_duration_minutes_check;
ALTER TABLE workout_plan_sets
    ADD CONSTRAINT workout_plan_sets_duration_minutes_check
    CHECK (duration_minutes IS NULL OR duration_minutes >= 0);

ALTER TABLE workout_plan_sets
    DROP CONSTRAINT IF EXISTS workout_plan_sets_distance_km_check;
ALTER TABLE workout_plan_sets
    ADD CONSTRAINT workout_plan_sets_distance_km_check
    CHECK (distance_km IS NULL OR distance_km >= 0);

CREATE INDEX IF NOT EXISTS idx_workout_plan_sets_plan_order
    ON workout_plan_sets(workout_plan_id, exercise_order, set_order);
