ALTER TABLE workout_plan_sets
    DROP CONSTRAINT IF EXISTS workout_plan_sets_reps_check;
ALTER TABLE workout_plan_sets
    ADD CONSTRAINT workout_plan_sets_reps_check CHECK (reps >= 0);

ALTER TABLE workout_sets
    DROP CONSTRAINT IF EXISTS workout_sets_reps_check;
ALTER TABLE workout_sets
    ADD CONSTRAINT workout_sets_reps_check CHECK (reps >= 0);
