import {
  EXERCISE_LIBRARY,
  INITIAL_WORKOUT_SESSION,
} from '@/src/features/workout/data/workoutMockData';

/**
 * Workout service abstraction.
 * Returns local demo exercise library and active workout session;
 * designed for direct swap to REST API endpoints later.
 */
export async function fetchExerciseLibrary() {
  return EXERCISE_LIBRARY.map((exercise) => ({
    ...exercise,
    personalRecord: { ...exercise.personalRecord },
    defaultSets: exercise.defaultSets.map((set) => ({ ...set })),
  }));
}

export async function fetchInitialWorkoutSession() {
  return {
    ...INITIAL_WORKOUT_SESSION,
    exercises: INITIAL_WORKOUT_SESSION.exercises.map((exercise) => ({
      ...exercise,
      personalRecord: { ...exercise.personalRecord },
      sets: exercise.sets.map((set) => ({ ...set })),
    })),
  };
}
