import { useCallback, useEffect, useMemo, useState } from 'react';

import { DASHBOARD_DEMO_DATA } from '@/src/features/dashboard/data/dashboardMockData';
import { fetchDashboardOverview } from '@/src/services/dashboardService';

const MAX_WATER_ML = 5000;

export function useDashboard() {
  const [dashboard, setDashboard] = useState(DASHBOARD_DEMO_DATA);
  const [selectedWorkoutIndex, setSelectedWorkoutIndex] = useState(0);
  const [strengthPeriod, setStrengthPeriod] = useState('week');
  const [selectedDayId, setSelectedDayId] = useState('thu');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadDashboard = useCallback(async () => {
    try {
      const data = await fetchDashboardOverview();
      setDashboard(data);
    } catch (error) {
      if (__DEV__) {
        console.warn('[FitTrack] Failed to load dashboard overview:', error);
      }
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadDashboard();
    setIsRefreshing(false);
  }, [loadDashboard]);

  const cycleTodayWorkout = useCallback(() => {
    setSelectedWorkoutIndex((prev) => {
      const total = dashboard.todayWorkouts.length;
      if (total <= 1) return 0;
      return (prev + 1) % total;
    });
  }, [dashboard.todayWorkouts.length]);

  const adjustWaterMl = useCallback((deltaMl) => {
    setDashboard((prev) => {
      const nextWater = Math.max(0, Math.min(MAX_WATER_ML, prev.dailyStats.waterMl + deltaMl));
      return {
        ...prev,
        dailyStats: {
          ...prev.dailyStats,
          waterMl: nextWater,
        },
      };
    });
  }, []);

  const todayWorkout = useMemo(() => {
    return dashboard.todayWorkouts[selectedWorkoutIndex] || dashboard.todayWorkouts[0];
  }, [dashboard.todayWorkouts, selectedWorkoutIndex]);

  const activeStrengthStats = useMemo(() => {
    return dashboard.strengthStats[strengthPeriod] || dashboard.strengthStats.week;
  }, [dashboard.strengthStats, strengthPeriod]);

  const selectedActivityDay = useMemo(() => {
    return (
      dashboard.weeklyActivity.days.find((day) => day.id === selectedDayId) ||
      dashboard.weeklyActivity.days[0]
    );
  }, [dashboard.weeklyActivity.days, selectedDayId]);

  return {
    isDemoData: dashboard.isDemoData,
    user: dashboard.user,
    todayWorkout,
    workoutTemplateCount: dashboard.todayWorkouts.length,
    dailyStats: dashboard.dailyStats,
    strengthPeriod,
    setStrengthPeriod,
    strengthStats: activeStrengthStats,
    weeklyActivity: dashboard.weeklyActivity,
    selectedActivityDay,
    setSelectedDayId,
    cycleTodayWorkout,
    adjustWaterMl,
    isRefreshing,
    refresh,
  };
}
