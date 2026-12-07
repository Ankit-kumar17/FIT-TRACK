import { DASHBOARD_DEMO_DATA } from '@/src/features/dashboard/data/dashboardMockData';

/**
 * Dashboard service abstraction.
 * Currently returns structured local demo data; ready to be replaced
 * with REST API calls once the Node.js / Express / MongoDB backend is built.
 */
export async function fetchDashboardOverview() {
  return {
    ...DASHBOARD_DEMO_DATA,
    todayWorkouts: DASHBOARD_DEMO_DATA.todayWorkouts.map((item) => ({
      ...item,
      muscleGroups: [...item.muscleGroups],
      exercisesPreview: item.exercisesPreview.map((ex) => ({ ...ex })),
    })),
    dailyStats: {
      ...DASHBOARD_DEMO_DATA.dailyStats,
      protein: { ...DASHBOARD_DEMO_DATA.dailyStats.protein },
      carbs: { ...DASHBOARD_DEMO_DATA.dailyStats.carbs },
      fat: { ...DASHBOARD_DEMO_DATA.dailyStats.fat },
    },
    strengthStats: {
      week: { ...DASHBOARD_DEMO_DATA.strengthStats.week },
      month: { ...DASHBOARD_DEMO_DATA.strengthStats.month },
    },
    weeklyActivity: {
      ...DASHBOARD_DEMO_DATA.weeklyActivity,
      days: DASHBOARD_DEMO_DATA.weeklyActivity.days.map((day) => ({ ...day })),
    },
  };
}
