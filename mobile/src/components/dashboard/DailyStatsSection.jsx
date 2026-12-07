import { Pressable, StyleSheet, View } from 'react-native';

import {
  AppCard,
  AppIcon,
  AppText,
  ProgressBar,
  SectionHeader,
} from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatLiters, formatNumber } from '@/src/utils/formatters';

export function DailyStatsSection({
  dailyStats,
  onAdjustWater,
  onOpenNutrition,
}) {
  const { colors, tokens } = useTheme();
  const {
    caloriesConsumed,
    caloriesGoal,
    caloriesBurned,
    protein,
    carbs,
    fat,
    waterMl,
    waterGoalMl,
    waterStepMl,
  } = dailyStats;

  const caloriesRemaining = Math.max(0, caloriesGoal - caloriesConsumed);
  const calorieProgress = caloriesGoal > 0 ? caloriesConsumed / caloriesGoal : 0;
  const waterProgress = waterGoalMl > 0 ? waterMl / waterGoalMl : 0;

  const macros = [
    { key: 'protein', label: 'Protein', data: protein, color: colors.macroProtein },
    { key: 'carbs', label: 'Carbs', data: carbs, color: colors.macroCarbs },
    { key: 'fat', label: 'Fat', data: fat, color: colors.macroFat },
  ];

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Daily Statistics"
        actionLabel="Nutrition"
        onActionPress={onOpenNutrition}
      />

      <Pressable
        onPress={onOpenNutrition}
        accessibilityRole="button"
        accessibilityLabel="View daily calories and nutrition details"
        style={({ pressed }) => [{ opacity: pressed ? 0.92 : 1 }]}>
        <AppCard style={styles.cardSpacing}>
          <View style={styles.calorieHeader}>
            <View>
              <AppText variant="label">CALORIES CONSUMED</AppText>
              <View style={styles.calorieNumbers}>
                <AppText variant="metric">{formatNumber(caloriesConsumed)}</AppText>
                <AppText variant="body" color={colors.textSecondary}>
                  {' '}
                  / {formatNumber(caloriesGoal)} kcal
                </AppText>
              </View>
            </View>

            <View
              style={[
                styles.burnPill,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderColor: colors.border,
                  borderRadius: tokens.radius.md,
                },
              ]}>
              <AppIcon name="flame" size={16} color={colors.macroFat} />
              <View>
                <AppText variant="bodyMedium">{formatNumber(caloriesBurned)} kcal</AppText>
                <AppText variant="caption" color={colors.textMuted} style={styles.smallLabel}>
                  Est. burned
                </AppText>
              </View>
            </View>
          </View>

          <ProgressBar progress={calorieProgress} color={colors.accent} height={9} />

          <View style={styles.calorieFooter}>
            <AppText variant="caption" color={colors.textSecondary}>
              {formatNumber(caloriesRemaining)} kcal remaining
            </AppText>
            <AppText variant="caption" color={colors.accentText} style={styles.percentText}>
              {Math.round(calorieProgress * 100)}% of target
            </AppText>
          </View>
        </AppCard>
      </Pressable>

      <AppCard style={styles.cardSpacing}>
        <View style={styles.macroGrid}>
          {macros.map((macro) => {
            const ratio = macro.data.goal > 0 ? macro.data.consumed / macro.data.goal : 0;
            return (
              <View key={macro.key} style={styles.macroColumn}>
                <View style={styles.macroLabelRow}>
                  <AppText variant="caption" color={colors.textSecondary} style={styles.macroTitle}>
                    {macro.label}
                  </AppText>
                  <AppText variant="caption" color={colors.textMuted}>
                    {Math.round(ratio * 100)}%
                  </AppText>
                </View>
                <AppText variant="section" style={styles.macroValue}>
                  {macro.data.consumed}
                  <AppText variant="caption" color={colors.textMuted}>
                    /{macro.data.goal}
                    {macro.data.unit}
                  </AppText>
                </AppText>
                <ProgressBar progress={ratio} color={macro.color} height={6} />
              </View>
            );
          })}
        </View>
      </AppCard>

      <AppCard>
        <View style={styles.waterHeader}>
          <View style={styles.waterTitleRow}>
            <View
              style={[
                styles.waterIconWrap,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderRadius: tokens.radius.sm,
                },
              ]}>
              <AppIcon name="water" size={16} color={colors.water} />
            </View>
            <View>
              <AppText variant="section">Water Intake</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {formatLiters(waterMl)} / {formatLiters(waterGoalMl)}
              </AppText>
            </View>
          </View>

          <View style={styles.waterControls}>
            <Pressable
              onPress={() => onAdjustWater(-waterStepMl)}
              disabled={waterMl <= 0}
              accessibilityRole="button"
              accessibilityLabel="Decrease water intake by 250 ml"
              style={({ pressed }) => [
                styles.stepButton,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderColor: colors.border,
                  borderRadius: tokens.radius.md,
                  minWidth: tokens.layout.minTouchTarget,
                  minHeight: tokens.layout.minTouchTarget,
                  opacity: waterMl <= 0 ? 0.4 : pressed ? 0.75 : 1,
                },
              ]}>
              <AppIcon name="minus" size={16} color={colors.text} />
            </Pressable>

            <Pressable
              onPress={() => onAdjustWater(waterStepMl)}
              accessibilityRole="button"
              accessibilityLabel="Add 250 ml of water"
              style={({ pressed }) => [
                styles.addWaterButton,
                {
                  backgroundColor: colors.accentSoft,
                  borderColor: colors.accentBorder,
                  borderRadius: tokens.radius.md,
                  minHeight: tokens.layout.minTouchTarget,
                  opacity: pressed ? 0.78 : 1,
                },
              ]}>
              <AppIcon name="add" size={15} color={colors.accentText} />
              <AppText variant="caption" color={colors.accentText} style={styles.addWaterText}>
                250 ml
              </AppText>
            </Pressable>
          </View>
        </View>

        <ProgressBar progress={waterProgress} color={colors.water} height={7} />
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },
  cardSpacing: {
    marginBottom: 10,
  },
  calorieHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
  },
  calorieNumbers: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
  },
  burnPill: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  smallLabel: {
    fontSize: 11,
  },
  calorieFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  percentText: {
    fontWeight: '600',
  },
  macroGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  macroColumn: {
    flex: 1,
  },
  macroLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  macroTitle: {
    fontWeight: '600',
  },
  macroValue: {
    marginBottom: 8,
    fontVariant: ['tabular-nums'],
  },
  waterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  waterTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  waterIconWrap: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepButton: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addWaterButton: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 12,
  },
  addWaterText: {
    fontWeight: '700',
  },
});

export default DailyStatsSection;
