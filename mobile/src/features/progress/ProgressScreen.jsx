import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, AppScreen, AppText } from '@/src/components/common';
import {
  ConsistencyCard,
  PersonalRecordsCard,
  ReportsSummaryCard,
  StrengthImprovementsCard,
  VolumeHistoryCard,
  WeightProgressionCard,
} from '@/src/components/progress';
import { useProgress } from '@/src/features/progress/hooks/useProgress';
import { useTheme } from '@/src/hooks/useTheme';

export default function ProgressScreen() {
  const { colors, tokens } = useTheme();
  const {
    isDemoData,
    unit,
    targetWeightKg,
    bodyWeightHistory,
    weightSummary,
    selectedWeightEntry,
    setSelectedWeightId,
    addBodyWeightEntry,
    reportPeriod,
    setReportPeriod,
    activeReport,
    selectedVolumePoint,
    setSelectedVolumeId,
    strengthImprovements,
    selectedPrMuscle,
    setSelectedPrMuscle,
    filteredPersonalRecords,
    consistency,
    consistencySummary,
    selectedConsistencyDay,
    setSelectedConsistencyDay,
    resetDemoProgress,
  } = useProgress();

  return (
    <AppScreen keyboardAvoiding>
      <View style={styles.headerRow}>
        <View>
          <AppText variant="label" color={colors.accentText}>
            ANALYTICS &amp; REPORTS • DEMO
          </AppText>
          <AppText variant="title">Progress</AppText>
        </View>

        <Pressable
          onPress={resetDemoProgress}
          accessibilityRole="button"
          accessibilityLabel="Reset demo progress data"
          style={({ pressed }) => [
            styles.resetBtn,
            {
              backgroundColor: colors.surfaceElevated,
              borderColor: colors.border,
              borderRadius: tokens.radius.pill,
              minHeight: tokens.layout.minTouchTarget - 4,
              opacity: pressed ? 0.8 : 1,
            },
          ]}>
          <AppIcon name="replay" size={15} color={colors.textSecondary} />
          <AppText variant="caption" color={colors.textSecondary} style={styles.resetText}>
            Reset
          </AppText>
        </Pressable>
      </View>

      <ReportsSummaryCard
        reportPeriod={reportPeriod}
        onChangePeriod={setReportPeriod}
        report={activeReport}
        unit={unit}
      />

      <WeightProgressionCard
        entries={bodyWeightHistory}
        summary={weightSummary}
        targetWeightKg={targetWeightKg}
        selectedEntry={selectedWeightEntry}
        onSelectEntry={setSelectedWeightId}
        onAddWeight={addBodyWeightEntry}
        unit={unit}
      />

      <VolumeHistoryCard
        series={activeReport.volumeSeries}
        selectedPoint={selectedVolumePoint}
        onSelectPoint={setSelectedVolumeId}
        reportPeriod={reportPeriod}
        unit={unit}
      />

      <StrengthImprovementsCard items={strengthImprovements} unit={unit} />

      <PersonalRecordsCard
        records={filteredPersonalRecords}
        selectedMuscle={selectedPrMuscle}
        onSelectMuscle={setSelectedPrMuscle}
        unit={unit}
      />

      <ConsistencyCard
        consistency={consistency}
        summary={consistencySummary}
        selectedDay={selectedConsistencyDay}
        onSelectDay={setSelectedConsistencyDay}
      />

      {isDemoData ? (
        <AppText variant="caption" color={colors.textMuted} style={styles.demoFooter}>
          Sample demo analytics • Weigh-ins stay local until backend sync
        </AppText>
      ) : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14,
  },
  resetBtn: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
  },
  resetText: {
    fontWeight: '600',
  },
  demoFooter: {
    textAlign: 'center',
    marginTop: 4,
  },
});
