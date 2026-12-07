export function toSafeNonNegative(value) {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? num : 0;
}

export function calculateMealTotals(items = []) {
  return items.reduce(
    (acc, item) => {
      acc.calories += toSafeNonNegative(item.calories);
      acc.protein += toSafeNonNegative(item.protein);
      acc.carbs += toSafeNonNegative(item.carbs);
      acc.fat += toSafeNonNegative(item.fat);
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

export function calculateDailyNutritionTotals(meals = {}) {
  return Object.values(meals).reduce(
    (acc, mealItems) => {
      const mealTotals = calculateMealTotals(mealItems);
      acc.calories += mealTotals.calories;
      acc.protein += mealTotals.protein;
      acc.carbs += mealTotals.carbs;
      acc.fat += mealTotals.fat;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

export function calculateGoalRatio(consumed, goal) {
  if (!goal || goal <= 0) return 0;
  return Math.max(0, Math.min(1, toSafeNonNegative(consumed) / goal));
}
