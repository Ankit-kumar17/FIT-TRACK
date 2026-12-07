import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  FOOD_CATALOG,
  MEAL_SECTIONS,
  NUTRITION_DEMO_DATA,
} from '@/src/features/nutrition/data/nutritionMockData';
import {
  calculateDailyNutritionTotals,
  calculateMealTotals,
  toSafeNonNegative,
} from '@/src/features/nutrition/utils/nutritionCalculations';
import {
  fetchDailyNutrition,
  fetchFoodCatalog,
} from '@/src/services/nutritionService';

const MAX_WATER_ML = 6000;

export function useNutrition() {
  const [goals, setGoals] = useState(NUTRITION_DEMO_DATA.goals);
  const [meals, setMeals] = useState(NUTRITION_DEMO_DATA.meals);
  const [waterMl, setWaterMl] = useState(NUTRITION_DEMO_DATA.waterMl);
  const [foodCatalog, setFoodCatalog] = useState(FOOD_CATALOG);

  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [targetMeal, setTargetMeal] = useState('breakfast');
  const [foodSearchQuery, setFoodSearchQuery] = useState('');

  const entryIdRef = useRef(100);

  useEffect(() => {
    let isMounted = true;

    async function hydrateNutrition() {
      try {
        const [daily, catalog] = await Promise.all([
          fetchDailyNutrition(),
          fetchFoodCatalog(),
        ]);
        if (!isMounted) return;
        setGoals(daily.goals);
        setMeals(daily.meals);
        setWaterMl(daily.waterMl);
        setFoodCatalog(catalog);
      } catch (error) {
        if (__DEV__) {
          console.warn('[FitTrack] Failed to load nutrition data:', error);
        }
      }
    }

    hydrateNutrition();

    return () => {
      isMounted = false;
    };
  }, []);

  const adjustWaterMl = useCallback((deltaMl) => {
    setWaterMl((prev) => Math.max(0, Math.min(MAX_WATER_ML, prev + deltaMl)));
  }, []);

  const openLogModal = useCallback((mealKey = 'breakfast') => {
    setTargetMeal(mealKey);
    setFoodSearchQuery('');
    setIsLogModalOpen(true);
  }, []);

  const closeLogModal = useCallback(() => {
    setIsLogModalOpen(false);
  }, []);

  const addFoodToMeal = useCallback((mealKey, foodItem) => {
    entryIdRef.current += 1;
    const newEntry = {
      id: `${mealKey}-food-${entryIdRef.current}`,
      name: String(foodItem.name || '').trim(),
      serving: String(foodItem.serving || '1 serving').trim() || '1 serving',
      calories: Math.round(toSafeNonNegative(foodItem.calories)),
      protein: Math.round(toSafeNonNegative(foodItem.protein)),
      carbs: Math.round(toSafeNonNegative(foodItem.carbs)),
      fat: Math.round(toSafeNonNegative(foodItem.fat)),
    };

    setMeals((prev) => ({
      ...prev,
      [mealKey]: [...(prev[mealKey] || []), newEntry],
    }));
  }, []);

  const removeFoodFromMeal = useCallback((mealKey, entryId) => {
    setMeals((prev) => ({
      ...prev,
      [mealKey]: (prev[mealKey] || []).filter((entry) => entry.id !== entryId),
    }));
  }, []);

  const resetDemoNutrition = useCallback(async () => {
    const fresh = await fetchDailyNutrition();
    setGoals(fresh.goals);
    setMeals(fresh.meals);
    setWaterMl(fresh.waterMl);
  }, []);

  const dailyTotals = useMemo(() => calculateDailyNutritionTotals(meals), [meals]);

  const mealTotalsByKey = useMemo(() => {
    const totals = {};
    for (const section of MEAL_SECTIONS) {
      totals[section.key] = calculateMealTotals(meals[section.key] || []);
    }
    return totals;
  }, [meals]);

  const filteredCatalog = useMemo(() => {
    const query = foodSearchQuery.trim().toLowerCase();
    if (!query) return foodCatalog;
    return foodCatalog.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.serving.toLowerCase().includes(query)
    );
  }, [foodCatalog, foodSearchQuery]);

  return {
    goals,
    meals,
    mealSections: MEAL_SECTIONS,
    mealTotalsByKey,
    dailyTotals,
    waterMl,
    adjustWaterMl,
    isLogModalOpen,
    targetMeal,
    setTargetMeal,
    openLogModal,
    closeLogModal,
    foodSearchQuery,
    setFoodSearchQuery,
    filteredCatalog,
    addFoodToMeal,
    removeFoodFromMeal,
    resetDemoNutrition,
  };
}
