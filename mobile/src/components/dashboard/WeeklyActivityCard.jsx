import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText, SectionHeader } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

const STATUS_LABEL = {
  completed: 'Completed',
  scheduled: 'Scheduled',
  rest: 'Rest Day',
};

export function WeeklyActivityCard({
  weeklyActivity,
  selectedDay,
  onSelectDay,
  onOpenProgress,
}) {
  const { colors, tokens } = useTheme();
  const maxDuration = Math.max(
    60,
    ...weeklyActivity.days.map((day) => day.durationMinutes || 0)
  );

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Weekly Activity"
        actionLabel="Reports"
        onActionPress={onOpenProgress}
      />

      <AppCard>
        <View style={styles.chartHeader}>
          <View>
            <AppText variant="label">THIS WEEK&apos;S SESSIONS</AppText>
            <AppText variant="caption" color={colors.textSecondary} style={styles.chartHint}>
              Tap any day bar to inspect session details
            </AppText>
          </View>
          <View
            style={[
              styles.streakBadge,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accentBorder,
                borderRadius: tokens.radius.pill,
              },
            ]}>
            <AppIcon name="flame" size={13} color={colors.accentText} />
            <AppText variant="caption" color={colors.accentText} style={styles.streakText}>
              {weeklyActivity.streakWeeks}w streak
            </AppText>
          </View>
        </View>

        <View style={styles.barsRow}>
          {weeklyActivity.days.map((day) => {
            const isSelected = selectedDay?.id === day.id;
            const isCompleted = day.status === 'completed';
            const isScheduled = day.status === 'scheduled';
            const heightPercent =
              day.durationMinutes > 0
                ? Math.max(18, Math.round((day.durationMinutes / maxDuration) * 100))
                : 10;

            const barFill = isCompleted
              ? colors.accent
              : isScheduled
                ? colors.surfaceElevated
                : colors.surfaceMuted;

            const barBorder = isSelected
              ? colors.text
              : isScheduled
                ? colors.border
                : 'transparent';

            return (
              <Pressable
                key={day.id}
                onPress={() => onSelectDay(day.id)}
                accessibilityRole="button"
                accessibilityLabel={`${day.dayName}: ${day.workoutName}`}
                accessibilityState={{ selected: isSelected }}
                style={styles.barColumn}>
                <View style={styles.barTrack}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: `${heightPercent}%`,
                        backgroundColor: barFill,
                        borderColor: barBorder,
                        borderWidth: isSelected || isScheduled ? 1.5 : 0,
                        borderRadius: tokens.radius.sm,
                      },
                    ]}
                  />
                </View>
                <View
                  style={[
                    styles.dayLabelPill,
                    {
                      backgroundColor: isSelected ? colors.surfaceElevated : 'transparent',
                      borderRadius: tokens.radius.sm,
                    },
                  ]}>
                  <AppText
                    variant="caption"
                    color={isSelected ? colors.text : colors.textSecondary}
                    style={isSelected ? styles.dayLabelActive : styles.dayLabel}>
                    {day.shortLabel}
                  </AppText>
                </View>
              </Pressable>
            );
          })}
        </View>

        {selectedDay ? (
          <View
            style={[
              styles.detailBox,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.borderSubtle,
                borderRadius: tokens.radius.md,
              },
            ]}>
            <View style={styles.detailLeft}>
              <AppText variant="bodyMedium">
                {selectedDay.dayName} • {selectedDay.workoutName}
              </AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {selectedDay.durationMinutes > 0
                  ? `${selectedDay.durationMinutes} min`
                  : 'Recovery'}
                {selectedDay.volumeKg > 0
                  ? ` • ${formatNumber(selectedDay.volumeKg)} kg volume`
                  : ''}
              </AppText>
            </View>
            <View
              style={[
                styles.statusChip,
                {
                  backgroundColor:
                    selectedDay.status === 'completed'
                      ? colors.accentSoft
                      : colors.surfaceElevated,
                  borderRadius: tokens.radius.pill,
                },
              ]}>
              <AppText
                variant="caption"
                color={
                  selectedDay.status === 'completed'
                    ? colors.accentText
                    : colors.textSecondary
                }
                style={styles.statusText}>
                {STATUS_LABEL[selectedDay.status] || selectedDay.status}
              </AppText>
            </View>
          </View>
        ) : null}

        <View
          style={[
            styles.summaryRow,
            {
              borderTopColor: colors.borderSubtle,
            },
          ]}>
          <View style={styles.summaryItem}>
            <AppText variant="subtitle">
              {weeklyActivity.completedWorkouts}/{weeklyActivity.plannedWorkouts}
            </AppText>
            <AppText variant="caption" color={colors.textMuted}>
              Completion
            </AppText>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
          <View style={styles.summaryItem}>
            <AppText variant="subtitle">
              {weeklyActivity.activeDays}/{weeklyActivity.totalDays}
            </AppText>
            <AppText variant="caption" color={colors.textMuted}>
              Active days
            </AppText>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
          <View style={styles.summaryItem}>
            <AppText variant="subtitle" color={colors.accentText}>
              {weeklyActivity.consistencyPercent}%
            </AppText>
            <AppText variant="caption" color={colors.textMuted}>
              Consistency
            </AppText>
          </View>
        </View>
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 16,
  },
  chartHint: {
    marginTop: 2,
  },
  streakBadge: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  streakText: {
    fontSize: 12,
    fontWeight: '700',
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 8,
    height: 118,
    marginBottom: 12,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  barTrack: {
    flex: 1,
    width: '100%',
    maxWidth: 30,
    justifyContent: 'flex-end',
    marginBottom: 6,
  },
  barFill: {
    width: '100%',
  },
  dayLabelPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  dayLabel: {
    fontWeight: '500',
  },
  dayLabelActive: {
    fontWeight: '700',
  },
  detailBox: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  detailLeft: {
    flex: 1,
    gap: 2,
  },
  statusChip: {
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  summaryRow: {
    borderTopWidth: 1,
    paddingTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  summaryDivider: {
    width: 1,
    height: 28,
  },
});

export default WeeklyActivityCard;
