import { StyleSheet, View } from 'react-native';

import { AppCard, AppText, ProgressBar, SectionHeader } from '@/src/components/common';
import { calculateEstimated1RM } from '@/src/features/progress/utils/progressCalculations';
import { useTheme } from '@/src/hooks/useTheme';

export function StrengthImprovementsCard({ items = [], unit = 'kg' }) {
  const { colors, tokens } = useTheme();

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Strength Improvements"
        subtitle="8-week working weight & estimated 1RM progression"
      />

      <AppCard style={styles.card}>
        {items.map((item, index) => {
          const gainKg = Math.round((item.currentWeightKg - item.startWeightKg) * 10) / 10;
          const gainPercent =
            item.startWeightKg > 0
              ? Math.round((gainKg / item.startWeightKg) * 100)
              : 0;
          const estimated1RM = calculateEstimated1RM(item.currentWeightKg, item.reps);
          const barProgress = Math.min(1, Math.max(0.25, gainPercent / 30));

          return (
            <View
              key={item.id}
              style={[
                styles.liftRow,
                index < items.length - 1 && {
                  borderBottomWidth: StyleSheet.hairlineWidth,
                  borderBottomColor: colors.borderSubtle,
                  paddingBottom: 12,
                },
              ]}>
              <View style={styles.topRow}>
                <View style={styles.liftLeft}>
                  <AppText variant="bodyMedium">{item.exercise}</AppText>
                  <AppText variant="caption" color={colors.textMuted}>
                    {item.muscleGroup} • {item.startWeightKg} → {item.currentWeightKg} {unit} (×{item.reps})
                  </AppText>
                </View>

                <View
                  style={[
                    styles.gainBadge,
                    {
                      backgroundColor: colors.accentSoft,
                      borderColor: colors.accentBorder,
                      borderRadius: tokens.radius.pill,
                    },
                  ]}>
                  <AppText variant="caption" color={colors.accentText} style={styles.gainText}>
                    +{gainKg} {unit} ({gainPercent}%)
                  </AppText>
                </View>
              </View>

              <ProgressBar progress={barProgress} color={colors.accent} height={6} />

              <View style={styles.bottomRow}>
                <AppText variant="caption" color={colors.textMuted}>
                  Est. 1RM: {estimated1RM} {unit}
                </AppText>
                <AppText variant="caption" color={colors.textMuted}>
                  {item.timeframe}
                </AppText>
              </View>
            </View>
          );
        })}
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 18,
  },
  card: {
    gap: 12,
  },
  liftRow: {
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  liftLeft: {
    flex: 1,
    gap: 2,
  },
  gainBadge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  gainText: {
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default StrengthImprovementsCard;
