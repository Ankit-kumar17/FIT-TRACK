/**
 * Parse positive numeric input safely for weight/rep calculations.
 */
export function parseNumericInput(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) && value > 0 ? value : 0;
  }
  const normalized = String(value ?? '').replace(',', '.').trim();
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

/**
 * Volume for a single set: Weight × Repetitions.
 * Only completed sets contribute to training volume.
 */
export function calculateSetVolume(set) {
  if (!set || !set.completed) {
    return 0;
  }
  const weight = parseNumericInput(set.weight);
  const reps = parseNumericInput(set.reps);
  return weight * reps;
}

/**
 * Total completed volume for an array of sets.
 */
export function calculateExerciseVolume(sets = []) {
  return sets.reduce((total, set) => total + calculateSetVolume(set), 0);
}

/**
 * Total completed volume across all exercises in a workout session.
 */
export function calculateSessionVolume(exercises = []) {
  return exercises.reduce(
    (total, exercise) => total + calculateExerciseVolume(exercise.sets),
    0
  );
}

/**
 * Count completed and total sets across all exercises.
 */
export function countSessionSets(exercises = []) {
  return exercises.reduce(
    (acc, exercise) => {
      const sets = exercise.sets || [];
      acc.total += sets.length;
      acc.completed += sets.filter((s) => s.completed).length;
      return acc;
    },
    { completed: 0, total: 0 }
  );
}

/**
 * Format seconds as MM:SS for rest timer displays.
 */
export function formatTimerSeconds(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
