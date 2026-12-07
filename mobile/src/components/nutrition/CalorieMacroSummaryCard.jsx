import { StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText, ProgressBar } from '@/src/components/common';
import { calculateGoalRatio } from '@/src/features/nutrition/utils/nutritionCalculations';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

export function CalorieMacroSummaryCard({ dailyTotals, goals }) {
  const { colors, tokens } = useTheme();

  const calorieRatio = calculateGoalRatio(dailyTotals.calories, goals.calories);
  const calorieDiff = goals.calories - dailyTotals.calories;
  const isOver = calorieDiff < 0;

  const macros = [
    {
      key: 'protein',
      label: 'Protein',
      consumed: dailyTotals.protein,
      goal: goals.protein,
      color: colors.macroProtein,
    },
    {
      key: 'carbs',
      label: 'Carbs',
      consumed: dailyTotals.carbs,
      goal: goals.carbs,
      color: colors.macroCarbs,
    },
    {
      key: 'fat',
      label: 'Fat',
      consumed: dailyTotals.fat,
      goal: goals.fat,
      color: colors.macroFat,
    },
  ];

  return (
    <AppCard variant="elevated" style={styles.card}>
      <View style={styles.calorieTop}>
        <View style={styles.calorieLeft}>
          <AppText variant="label" color={colors.accentText}>
            DAILY CALORIE GOAL
          </AppText>
          <View style={styles.calorieNumbers}>
            <AppText variant="hero">{formatNumber(dailyTotals.calories)}</AppText>
            <AppText variant="body" color={colors.textSecondary}>
              {' '}
              / {formatNumber(goals.calories)} kcal
            </AppText>
          </View>
        </View>

        <View
          style={[
            styles.statusPill,
            {
              backgroundColor: isOver ? colors.surface : colors.accentSoft,
              borderColor: isOver ? colors.warning : colors.accentBorder,
              borderRadius: tokens.radius.pill,
            },
          ]}>
          <AppIcon
            name="flame"
            size={14}
            color={isOver ? colors.warning : colors.accentText}
          />
          <AppText
            variant="caption"
            color={isOver ? colors.warning : colors.accentText}
            style={styles.statusText}>
            {isOver
              ? `${formatNumber(Math.abs(calorieDiff))} over`
              : `${formatNumber(calorieDiff)} left`}
          </AppText>
        </View>
      </View>

      <ProgressBar
        progress={calorieRatio}
        color={isOver ? colors.warning : colors.accent}
        height={10}
      />

      <View
        style={[
          styles.macrosContainer,
          { borderTopColor: colors.borderSubtle },
        ]}>
        {macros.map((macro) => {
          const ratio = calculateGoalRatio(macro.consumed, macro.goal);
          const remaining = Math.max(0, macro.goal - macro.consumed);

          return (
            <View key={macro.key} style={styles.macroCol}>
              <View style={styles.macroTopRow}>
                <AppText variant="caption" color={colors.textSecondary} style={styles.macroLabel}>
                  {macro.label}
                </AppText>
                <AppText variant="caption" color={colors.textMuted}>
                  {Math.round(ratio * 100)}%
                </AppText>
              </View>
              <AppText variant="subtitle" style={styles.macroValue}>
                {Math.round(macro.consumed)}
                <AppText variant="caption" color={colors.textMuted}>
                  /{macro.goal}g
                </AppText>
              </AppText>
              <ProgressBar progress={ratio} color={macro.color} height={6} />
              <AppText variant="caption" color={colors.textMuted} style={styles.macroRemaining}>
                {remaining}g left
              </AppText>
            </View>
          );
        })}
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },
  calorieTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  calorieLeft: {
    flex: 1,
    gap: 4,
  },
  calorieNumbers: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  statusPill: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  statusText: {
    fontWeight: '700',
  },
  macrosContainer: {
    borderTopWidth: 1,
    marginTop: 16,
    paddingTop: 14,
    flexDirection: 'row',
    gap: 12,
  },
  macroCol: {
    flex: 1,
  },
  macroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  macroLabel: {
    fontWeight: '600',
  },
  macroValue: {
    marginBottom: 8,
    fontVariant: ['tabular-nums'],
  },
  macroRemaining: {
    marginTop: 5,
    fontSize: 11,
  },
});

export default CalorieMacroSummaryCard;
