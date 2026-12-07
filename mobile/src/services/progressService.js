import { PROGRESS_DEMO_DATA } from '@/src/features/progress/data/progressMockData';

/**
 * Progress & analytics service abstraction.
 * Currently returns structured local demo data; ready to be replaced
 * with REST API calls once the Node.js / Express / MongoDB backend is built.
 */
export async function fetchProgressAnalytics() {
  return {
    ...PROGRESS_DEMO_DATA,
    bodyWeightHistory: PROGRESS_DEMO_DATA.bodyWeightHistory.map((item) => ({ ...item })),
    reports: {
      weekly: {
        ...PROGRESS_DEMO_DATA.reports.weekly,
        volumeSeries: PROGRESS_DEMO_DATA.reports.weekly.volumeSeries.map((v) => ({ ...v })),
      },
      monthly: {
        ...PROGRESS_DEMO_DATA.reports.monthly,
        volumeSeries: PROGRESS_DEMO_DATA.reports.monthly.volumeSeries.map((v) => ({ ...v })),
      },
    },
    strengthImprovements: PROGRESS_DEMO_DATA.strengthImprovements.map((item) => ({ ...item })),
    personalRecords: PROGRESS_DEMO_DATA.personalRecords.map((item) => ({ ...item })),
    consistency: {
      ...PROGRESS_DEMO_DATA.consistency,
      dayHeaders: [...PROGRESS_DEMO_DATA.consistency.dayHeaders],
      weeks: PROGRESS_DEMO_DATA.consistency.weeks.map((week) => ({
        ...week,
        days: week.days.map((day) => ({ ...day })),
      })),
    },
  };
}
