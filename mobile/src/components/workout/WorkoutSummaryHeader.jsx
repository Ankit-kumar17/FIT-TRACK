import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

const VIEW_TABS = [
  { key: 'session', label: 'Active Workout' },
  { key: 'library', label: 'Exercise Library' },
];

export function WorkoutSummaryHeader({
  activeView,
  onChangeView,
  sessionTitle,
  totalVolume,
  setCounts,
  exerciseCount,
  libraryCount,
  unit = 'kg',
}) {
  const { colors, tokens } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <View>
          <AppText variant="label" color={colors.accentText}>
            TRAINING LOGGER • DEMO
          </AppText>
          <AppText variant="title">Workout</AppText>
        </View>

        <View
          style={[
            styles.badgePill,
            {
              backgroundColor: colors.surfaceElevated,
              borderColor: colors.border,
              borderRadius: tokens.radius.pill,
            },
          ]}>
          <AppIcon name="workout" size={14} color={colors.accentText} />
          <AppText variant="caption" color={colors.textSecondary} style={styles.badgeText}>
            {libraryCount} exercises
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.segmentRow,
          {
            backgroundColor: colors.surfaceMuted,
            borderColor: colors.border,
            borderRadius: tokens.radius.md,
          },
        ]}>
        {VIEW_TABS.map((tab) => {
          const isActive = activeView === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => onChangeView(tab.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              style={({ pressed }) => [
                styles.segmentButton,
                {
                  backgroundColor: isActive ? colors.accent : 'transparent',
                  borderRadius: tokens.radius.sm,
                  minHeight: tokens.layout.minTouchTarget - 4,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}>
              <AppText
                variant="caption"
                color={isActive ? colors.onAccent : colors.textSecondary}
                style={isActive ? styles.segmentActiveText : styles.segmentText}>
                {tab.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <AppCard padding="md" style={styles.summaryCard}>
        <View style={styles.summaryTop}>
          <AppText variant="section" numberOfLines={1} style={styles.sessionTitle}>
            {sessionTitle}
          </AppText>
          <AppText variant="caption" color={colors.textMuted}>
            Completed sets only
          </AppText>
        </View>

        <View style={styles.metricsRow}>
          <View style={styles.metricBlock}>
            <AppText variant="metric" color={colors.accentText}>
              {formatNumber(totalVolume)} {unit}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              Training volume
            </AppText>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.metricBlock}>
            <AppText variant="subtitle">
              {setCounts.completed}/{setCounts.total}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              Sets done
            </AppText>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.metricBlock}>
            <AppText variant="subtitle">{exerciseCount}</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              Exercises
            </AppText>
          </View>
        </View>
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
  },
  badgePill: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    fontWeight: '600',
  },
  segmentRow: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 4,
    gap: 4,
    marginBottom: 10,
  },
  segmentButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: {
    fontWeight: '500',
  },
  segmentActiveText: {
    fontWeight: '700',
  },
  summaryCard: {
    gap: 10,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sessionTitle: {
    flex: 1,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metricBlock: {
    flex: 1,
    gap: 2,
  },
  divider: {
    width: 1,
    height: 30,
    marginHorizontal: 10,
  },
});

export default WorkoutSummaryHeader;
