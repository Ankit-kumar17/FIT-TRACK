import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { PROGRESS_DEMO_DATA } from '@/src/features/progress/data/progressMockData';
import {
  computeConsistencySummary,
  computeWeightSummary,
} from '@/src/features/progress/utils/progressCalculations';
import { fetchProgressAnalytics } from '@/src/services/progressService';

function formatShortDate(date = new Date()) {
  try {
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
  } catch {
    return 'Today';
  }
}

function formatFullDate(date = new Date()) {
  try {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  } catch {
    return 'Today';
  }
}

export function useProgress() {
  const [data, setData] = useState(PROGRESS_DEMO_DATA);
  const [reportPeriod, setReportPeriod] = useState('weekly');
  const [selectedWeightId, setSelectedWeightId] = useState('bw-8');
  const [selectedVolumeId, setSelectedVolumeId] = useState('w6');
  const [selectedPrMuscle, setSelectedPrMuscle] = useState('All');
  const [selectedConsistencyDay, setSelectedConsistencyDay] = useState(null);

  const weightCounterRef = useRef(100);

  useEffect(() => {
    let isMounted = true;

    async function hydrateProgress() {
      try {
        const fetched = await fetchProgressAnalytics();
        if (!isMounted) return;
        setData(fetched);
      } catch (error) {
        if (__DEV__) {
          console.warn('[FitTrack] Failed to load progress analytics:', error);
        }
      }
    }

    hydrateProgress();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleChangeReportPeriod = useCallback(
    (nextPeriod) => {
      setReportPeriod(nextPeriod);
      const series = data.reports[nextPeriod]?.volumeSeries || [];
      if (series.length > 0) {
        setSelectedVolumeId(series[series.length - 1].id);
      }
    },
    [data.reports]
  );

  const addBodyWeightEntry = useCallback((rawWeight) => {
    const parsed = Number.parseFloat(String(rawWeight ?? '').replace(',', '.').trim());
    if (!Number.isFinite(parsed) || parsed < 25 || parsed > 300) {
      return { ok: false, error: 'Enter a valid weight between 25 and 300 kg.' };
    }

    const rounded = Math.round(parsed * 10) / 10;
    weightCounterRef.current += 1;
    const now = new Date();
    const newEntry = {
      id: `bw-custom-${weightCounterRef.current}`,
      dateLabel: formatShortDate(now),
      fullDate: formatFullDate(now),
      weightKg: rounded,
    };

    setData((prev) => ({
      ...prev,
      bodyWeightHistory: [...prev.bodyWeightHistory.slice(-7), newEntry],
    }));
    setSelectedWeightId(newEntry.id);
    return { ok: true };
  }, []);

  const resetDemoProgress = useCallback(async () => {
    const fresh = await fetchProgressAnalytics();
    setData(fresh);
    setSelectedWeightId(
      fresh.bodyWeightHistory[fresh.bodyWeightHistory.length - 1]?.id || 'bw-8'
    );
    const activeSeries = fresh.reports[reportPeriod]?.volumeSeries || [];
    if (activeSeries.length > 0) {
      setSelectedVolumeId(activeSeries[activeSeries.length - 1].id);
    }
    setSelectedPrMuscle('All');
    setSelectedConsistencyDay(null);
  }, [reportPeriod]);

  const weightSummary = useMemo(
    () => computeWeightSummary(data.bodyWeightHistory, data.targetWeightKg),
    [data.bodyWeightHistory, data.targetWeightKg]
  );

  const selectedWeightEntry = useMemo(() => {
    return (
      data.bodyWeightHistory.find((entry) => entry.id === selectedWeightId) ||
      data.bodyWeightHistory[data.bodyWeightHistory.length - 1]
    );
  }, [data.bodyWeightHistory, selectedWeightId]);

  const activeReport = useMemo(
    () => data.reports[reportPeriod] || data.reports.weekly,
    [data.reports, reportPeriod]
  );

  const selectedVolumePoint = useMemo(() => {
    const series = activeReport.volumeSeries || [];
    return (
      series.find((point) => point.id === selectedVolumeId) ||
      series[series.length - 1]
    );
  }, [activeReport.volumeSeries, selectedVolumeId]);

  const filteredPersonalRecords = useMemo(() => {
    if (selectedPrMuscle === 'All') return data.personalRecords;
    return data.personalRecords.filter((pr) => pr.muscleGroup === selectedPrMuscle);
  }, [data.personalRecords, selectedPrMuscle]);

  const consistencySummary = useMemo(
    () => computeConsistencySummary(data.consistency.weeks),
    [data.consistency.weeks]
  );

  return {
    isDemoData: data.isDemoData,
    unit: data.unit,
    targetWeightKg: data.targetWeightKg,
    bodyWeightHistory: data.bodyWeightHistory,
    weightSummary,
    selectedWeightEntry,
    setSelectedWeightId,
    addBodyWeightEntry,
    reportPeriod,
    setReportPeriod: handleChangeReportPeriod,
    activeReport,
    selectedVolumePoint,
    setSelectedVolumeId,
    strengthImprovements: data.strengthImprovements,
    selectedPrMuscle,
    setSelectedPrMuscle,
    filteredPersonalRecords,
    consistency: data.consistency,
    consistencySummary,
    selectedConsistencyDay,
    setSelectedConsistencyDay,
    resetDemoProgress,
  };
}
