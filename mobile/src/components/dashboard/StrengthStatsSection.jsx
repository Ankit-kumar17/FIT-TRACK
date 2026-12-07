import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, SectionHeader, StatTile } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

const PERIODS = [
  { key: 'week', label: 'Week' },
  { key: 'month', label: 'Month' },
];

export function StrengthStatsSection({
  strengthStats,
  period,
  onChangePeriod,
  unit = 'kg',
  onOpenProgress,
}) {
  const { colors, tokens } = useTheme();
  const periodLabel = period === 'month' ? 'This month' : 'This week';

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Strength Statistics"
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
            {PERIODS.map((item) => {
              const isActive = period === item.key;
              return (
                <Pressable
                  key={item.key}
                  onPress={() => onChangePeriod(item.key)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isActive }}
                  style={({ pressed }) => [
                    styles.segmentButton,
                    {
                      backgroundColor: isActive ? colors.accent : 'transparent',
                      borderRadius: tokens.radius.pill,
                      opacity: pressed ? 0.84 : 1,
                    },
                  ]}>
                  <AppText
                    variant="caption"
                    color={isActive ? colors.onAccent : colors.textSecondary}
                    style={isActive ? styles.segmentActiveText : styles.segmentText}>
                    {item.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        }
      />

      <View style={styles.gridRow}>
        <StatTile
          label="Total Volume"
          value={`${formatNumber(strengthStats.totalVolumeKg)} ${unit}`}
          subvalue={periodLabel}
          badge={strengthStats.volumeDelta}
          icon="trendingUp"
          iconColor={colors.accentText}
          onPress={onOpenProgress}
        />
        <StatTile
          label="Total Exercises"
          value={formatNumber(strengthStats.totalExercises)}
          subvalue={`${periodLabel} logged`}
          icon="workout"
          iconColor={colors.info}
          onPress={onOpenProgress}
        />
      </View>

      <View style={styles.gridRow}>
        <StatTile
          label="Total Sets"
          value={formatNumber(strengthStats.totalSets)}
          subvalue="Completed sets"
          icon="checkCircle"
          iconColor={colors.success}
          onPress={onOpenProgress}
        />
        <StatTile
          label="Personal Records"
          value={`${strengthStats.personalRecords} PRs`}
          subvalue={strengthStats.latestPrLabel}
          icon="trophy"
          iconColor={colors.warning}
          onPress={onOpenProgress}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },
  segmentWrap: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 3,
    gap: 2,
  },
  segmentButton: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    minHeight: 30,
    justifyContent: 'center',
  },
  segmentText: {
    fontWeight: '500',
  },
  segmentActiveText: {
    fontWeight: '700',
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
});

export default StrengthStatsSection;
