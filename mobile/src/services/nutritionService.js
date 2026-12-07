import {
  FOOD_CATALOG,
  NUTRITION_DEMO_DATA,
} from '@/src/features/nutrition/data/nutritionMockData';

/**
 * Nutrition service abstraction.
 * Currently returns structured local demo data; ready to be replaced
 * with REST API calls once the Node.js / Express / MongoDB backend is built.
 */
export async function fetchDailyNutrition() {
  const clonedMeals = {};
  for (const [mealKey, entries] of Object.entries(NUTRITION_DEMO_DATA.meals)) {
    clonedMeals[mealKey] = entries.map((entry) => ({ ...entry }));
  }

  return {
    isDemoData: NUTRITION_DEMO_DATA.isDemoData,
    goals: { ...NUTRITION_DEMO_DATA.goals },
    waterMl: NUTRITION_DEMO_DATA.waterMl,
    meals: clonedMeals,
  };
}

export async function fetchFoodCatalog() {
  return FOOD_CATALOG.map((item) => ({ ...item }));
}
