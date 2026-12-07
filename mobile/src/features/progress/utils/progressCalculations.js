/**
 * Estimate 1-Rep Max using the Epley formula.
 */
export function calculateEstimated1RM(weight, reps) {
  const w = Number(weight);
  const r = Number(reps);
  if (!Number.isFinite(w) || w <= 0) return 0;
  if (!Number.isFinite(r) || r <= 1) return Math.round(w * 10) / 10;
  return Math.round(w * (1 + r / 30) * 10) / 10;
}

/**
 * Summarize body weight history entries (sorted oldest -> newest).
 */
export function computeWeightSummary(entries = [], targetKg = 75) {
  if (!entries.length) {
    return {
      currentKg: 0,
      startKg: 0,
      totalChangeKg: 0,
      remainingToGoalKg: 0,
      goalProgress: 0,
      minKg: 0,
      maxKg: 0,
    };
  }

  const startKg = entries[0].weightKg;
  const currentKg = entries[entries.length - 1].weightKg;
  const totalChangeKg = Math.round((currentKg - startKg) * 10) / 10;
  const remainingToGoalKg = Math.round((currentKg - targetKg) * 10) / 10;

  const totalDistance = Math.abs(startKg - targetKg);
  const coveredDistance = Math.abs(startKg - currentKg);
  const movingTowardGoal =
    (startKg >= targetKg && currentKg <= startKg) ||
    (startKg <= targetKg && currentKg >= startKg);

  let goalProgress = 0;
  if (totalDistance === 0) {
    goalProgress = 1;
  } else if (movingTowardGoal) {
    goalProgress = Math.max(0, Math.min(1, coveredDistance / totalDistance));
  }

  const weights = entries.map((e) => e.weightKg);
  return {
    currentKg,
    startKg,
    totalChangeKg,
    remainingToGoalKg,
    goalProgress,
    minKg: Math.min(...weights),
    maxKg: Math.max(...weights),
  };
}

/**
 * Compute consistency summary from a 2D array of weeks/days.
 */
export function computeConsistencySummary(weeks = []) {
  let completedWorkouts = 0;
  let recoveryDays = 0;
  let plannedWorkouts = 0;

  for (const week of weeks) {
    for (const day of week.days || []) {
      if (day.type === 'workout') {
        completedWorkouts += 1;
        plannedWorkouts += 1;
      } else if (day.type === 'missed') {
        plannedWorkouts += 1;
      } else if (day.type === 'recovery') {
        recoveryDays += 1;
      }
    }
  }

  const completionRate =
    plannedWorkouts > 0 ? Math.round((completedWorkouts / plannedWorkouts) * 100) : 0;

  return {
    completedWorkouts,
    plannedWorkouts,
    recoveryDays,
    activeDays: completedWorkouts + recoveryDays,
    completionRate,
  };
}
