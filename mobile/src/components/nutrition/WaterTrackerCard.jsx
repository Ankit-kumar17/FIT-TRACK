import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText, ProgressBar } from '@/src/components/common';
import { calculateGoalRatio } from '@/src/features/nutrition/utils/nutritionCalculations';
import { useTheme } from '@/src/hooks/useTheme';
import { formatLiters } from '@/src/utils/formatters';

export function WaterTrackerCard({
  waterMl,
  waterGoalMl,
  stepMl = 250,
  onAdjustWater,
}) {
  const { colors, tokens } = useTheme();
  const ratio = calculateGoalRatio(waterMl, waterGoalMl);
  const glassCount = Math.round(waterMl / stepMl);
  const goalGlasses = Math.round(waterGoalMl / stepMl);

  return (
    <AppCard style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.titleGroup}>
          <View
            style={[
              styles.iconBox,
              {
                backgroundColor: colors.surfaceElevated,
                borderRadius: tokens.radius.sm,
              },
            ]}>
            <AppIcon name="water" size={18} color={colors.water} />
          </View>
          <View>
            <AppText variant="section">Water Tracking</AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              {formatLiters(waterMl)} / {formatLiters(waterGoalMl)} • {glassCount}/{goalGlasses} glasses
            </AppText>
          </View>
        </View>

        <AppText variant="bodyMedium" color={colors.water} style={styles.percentText}>
          {Math.round(ratio * 100)}%
        </AppText>
      </View>

      <ProgressBar progress={ratio} color={colors.water} height={8} style={styles.progress} />

      <View style={styles.controlsRow}>
        <Pressable
          onPress={() => onAdjustWater(-stepMl)}
          disabled={waterMl <= 0}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${stepMl} ml of water`}
          style={({ pressed }) => [
            styles.controlBtn,
            {
              backgroundColor: colors.surfaceElevated,
              borderColor: colors.border,
              borderRadius: tokens.radius.md,
              minHeight: tokens.layout.minTouchTarget,
              opacity: waterMl <= 0 ? 0.4 : pressed ? 0.78 : 1,
            },
          ]}>
          <AppIcon name="minus" size={15} color={colors.text} />
          <AppText variant="caption" color={colors.text} style={styles.btnLabel}>
            {stepMl} ml
          </AppText>
        </Pressable>

        <Pressable
          onPress={() => onAdjustWater(stepMl)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${stepMl} ml of water`}
          style={({ pressed }) => [
            styles.controlBtn,
            {
              backgroundColor: colors.accentSoft,
              borderColor: colors.accentBorder,
              borderRadius: tokens.radius.md,
              minHeight: tokens.layout.minTouchTarget,
              opacity: pressed ? 0.78 : 1,
            },
          ]}>
          <AppIcon name="add" size={15} color={colors.accentText} />
          <AppText variant="caption" color={colors.accentText} style={styles.btnLabel}>
            {stepMl} ml
          </AppText>
        </Pressable>

        <Pressable
          onPress={() => onAdjustWater(stepMl * 2)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${stepMl * 2} ml of water`}
          style={({ pressed }) => [
            styles.controlBtn,
            {
              backgroundColor: colors.accentSoft,
              borderColor: colors.accentBorder,
              borderRadius: tokens.radius.md,
              minHeight: tokens.layout.minTouchTarget,
              opacity: pressed ? 0.78 : 1,
            },
          ]}>
          <AppIcon name="add" size={15} color={colors.accentText} />
          <AppText variant="caption" color={colors.accentText} style={styles.btnLabel}>
            {stepMl * 2} ml
          </AppText>
        </Pressable>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconBox: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentText: {
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  progress: {
    marginBottom: 12,
  },
  controlsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  controlBtn: {
    flex: 1,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  btnLabel: {
    fontWeight: '700',
  },
});

export default WaterTrackerCard;
