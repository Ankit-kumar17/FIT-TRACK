import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, SectionHeader, StatTile } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

const REPORT_PERIODS = [
  { key: 'weekly', label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
];

export function ReportsSummaryCard({
  reportPeriod,
  onChangePeriod,
  report,
  unit = 'kg',
}) {
  const { colors, tokens } = useTheme();

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Training Reports"
        subtitle={report.periodLabel}
        rightElement={
          <View
            style={[
              styles.segmentWrap,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.border,
                borderRadius: tokens.radius.pill,
              },
            ]}>
            {REPORT_PERIODS.map((period) => {
              const isActive = reportPeriod === period.key;
              return (
                <Pressable
                  key={period.key}
                  onPress={() => onChangePeriod(period.key)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isActive }}
                  style={({ pressed }) => [
                    styles.segmentBtn,
                    {
                      backgroundColor: isActive ? colors.accent : 'transparent',
                      borderRadius: tokens.radius.pill,
                      opacity: pressed ? 0.84 : 1,
                    },
                  ]}>
                  <AppText
                    variant="caption"
                    color={isActive ? colors.onAccent : colors.textSecondary}
                    style={isActive ? styles.activeText : styles.inactiveText}>
                    {period.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        }
      />

      <View style={styles.gridRow}>
        <StatTile
          label="Workouts"
          value={`${report.workoutsCompleted}/${report.workoutsTarget}`}
          subvalue={`${report.activeMinutes} active min`}
          icon="workout"
          iconColor={colors.accentText}
        />
        <StatTile
          label="Total Volume"
          value={`${formatNumber(report.totalVolumeKg)} ${unit}`}
          subvalue={report.periodLabel}
          badge={report.volumeChangeLabel}
          icon="barChart"
          iconColor={colors.info}
        />
      </View>

      <View style={styles.gridRow}>
        <StatTile
          label="Avg Duration"
          value={`${report.avgDurationMin} min`}
          subvalue="Per session"
          icon="timer"
          iconColor={colors.warning}
        />
        <StatTile
          label="Consistency"
          value={`${report.consistencyPercent}%`}
          subvalue="Schedule adherence"
          icon="checkCircle"
          iconColor={colors.success}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 16,
  },
  segmentWrap: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 3,
    gap: 2,
  },
  segmentBtn: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    minHeight: 30,
    justifyContent: 'center',
  },
  inactiveText: {
    fontWeight: '500',
  },
  activeText: {
    fontWeight: '700',
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
});

export default ReportsSummaryCard;
