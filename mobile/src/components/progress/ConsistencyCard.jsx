import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText, SectionHeader } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';

const DAY_TYPE_LABEL = {
  workout: 'Training Completed',
  recovery: 'Active Recovery',
  missed: 'Missed Session',
  rest: 'Rest / Scheduled',
};

export function ConsistencyCard({
  consistency,
  summary,
  selectedDay,
  onSelectDay,
}) {
  const { colors, tokens } = useTheme();

  const getCellStyle = (type) => {
    if (type === 'workout') {
      return { backgroundColor: colors.accent, borderColor: colors.accent };
    }
    if (type === 'recovery') {
      return { backgroundColor: colors.info, borderColor: colors.info };
    }
    if (type === 'missed') {
      return { backgroundColor: colors.surfaceElevated, borderColor: colors.danger };
    }
    return { backgroundColor: colors.surfaceMuted, borderColor: colors.borderSubtle };
  };

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Workout Consistency"
        subtitle="Last 4 weeks • Tap any day cell to inspect"
      />

      <AppCard>
        <View style={styles.topStats}>
          <View style={styles.statItem}>
            <AppText variant="metric" color={colors.accentText}>
              {summary.completionRate}%
            </AppText>
            <AppText variant="caption" color={colors.textMuted}>
              Completion
            </AppText>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.statItem}>
            <View style={styles.streakRow}>
              <AppIcon name="flame" size={16} color={colors.warning} />
              <AppText variant="subtitle">{consistency.streakWeeks} weeks</AppText>
            </View>
            <AppText variant="caption" color={colors.textMuted}>
              Active streak
            </AppText>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.statItem}>
            <AppText variant="subtitle">{summary.activeDays}/28</AppText>
            <AppText variant="caption" color={colors.textMuted}>
              Active days
            </AppText>
          </View>
        </View>

        <View style={styles.gridHeader}>
          <View style={styles.weekLabelSpacer} />
          {consistency.dayHeaders.map((label, index) => (
            <AppText
              key={`${label}-${index}`}
              variant="caption"
              color={colors.textMuted}
              style={styles.dayHeaderText}>
              {label}
            </AppText>
          ))}
        </View>

        <View style={styles.gridRows}>
          {consistency.weeks.map((week) => (
            <View key={week.id} style={styles.weekRow}>
              <AppText variant="caption" color={colors.textMuted} style={styles.weekLabel}>
                {week.label}
              </AppText>
              {week.days.map((day) => {
                const isSelected = selectedDay?.id === day.id;
                const cellColors = getCellStyle(day.type);
                return (
                  <Pressable
                    key={day.id}
                    onPress={() => onSelectDay({ ...day, weekLabel: week.label })}
                    accessibilityRole="button"
                    accessibilityLabel={`${week.label}: ${day.title}`}
                    style={({ pressed }) => [
                      styles.dayCell,
                      {
                        backgroundColor: cellColors.backgroundColor,
                        borderColor: isSelected ? colors.text : cellColors.borderColor,
                        borderWidth: isSelected ? 2 : 1,
                        borderRadius: tokens.radius.sm,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                  />
                );
              })}
            </View>
          ))}
        </View>

        {selectedDay ? (
          <View
            style={[
              styles.selectedBox,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.borderSubtle,
                borderRadius: tokens.radius.md,
              },
            ]}>
            <AppText variant="bodyMedium">
              Week of {selectedDay.weekLabel} • {selectedDay.title}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              {DAY_TYPE_LABEL[selectedDay.type] || selectedDay.type}
            </AppText>
          </View>
        ) : null}

        <View style={[styles.legendRow, { borderTopColor: colors.borderSubtle }]}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.accent }]} />
            <AppText variant="caption" color={colors.textMuted}>
              Workout
            </AppText>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.info }]} />
            <AppText variant="caption" color={colors.textMuted}>
              Recovery
            </AppText>
          </View>
          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                {
                  backgroundColor: colors.surfaceMuted,
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            />
            <AppText variant="caption" color={colors.textMuted}>
              Rest
            </AppText>
          </View>
          <View style={styles.legendItem}>
            <View
              style={[
                styles.legendDot,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderWidth: 1,
                  borderColor: colors.danger,
                },
              ]}
            />
            <AppText variant="caption" color={colors.textMuted}>
              Missed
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
  topStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  divider: {
    width: 1,
    height: 28,
  },
  gridHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  weekLabelSpacer: {
    width: 48,
  },
  dayHeaderText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '600',
  },
  gridRows: {
    gap: 6,
    marginBottom: 12,
  },
  weekRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  weekLabel: {
    width: 48,
    fontSize: 11,
  },
  dayCell: {
    flex: 1,
    height: 26,
  },
  selectedBox: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 2,
    marginBottom: 12,
  },
  legendRow: {
    borderTopWidth: 1,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 3,
  },
});

export default ConsistencyCard;
