import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppText, SectionHeader } from '@/src/components/common';
import {
  EXPERIENCE_LEVELS,
  FITNESS_GOALS,
  UNIT_OPTIONS,
} from '@/src/features/profile/data/profileMockData';
import { useTheme } from '@/src/hooks/useTheme';

export function TrainingSetupCard({
  fitnessGoal,
  experienceLevel,
  preferredUnit,
  onSelectGoal,
  onSelectExperience,
  onSelectUnit,
}) {
  const { colors, tokens } = useTheme();

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Training & Units"
        subtitle="Personalize your fitness focus and measurement units"
      />

      <AppCard style={styles.card}>
        <View style={styles.group}>
          <AppText variant="label" style={styles.groupLabel}>
            FITNESS GOAL
          </AppText>
          <View style={styles.chipsWrap}>
            {FITNESS_GOALS.map((goal) => {
              const isSelected = fitnessGoal === goal;
              return (
                <Pressable
                  key={goal}
                  onPress={() => onSelectGoal(goal)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  style={({ pressed }) => [
                    styles.chip,
                    {
                      backgroundColor: isSelected ? colors.accent : colors.surfaceMuted,
                      borderColor: isSelected ? colors.accent : colors.border,
                      borderRadius: tokens.radius.pill,
                      minHeight: tokens.layout.minTouchTarget - 8,
                      opacity: pressed ? 0.84 : 1,
                    },
                  ]}>
                  <AppText
                    variant="caption"
                    color={isSelected ? colors.onAccent : colors.textSecondary}
                    style={isSelected ? styles.activeText : styles.inactiveText}>
                    {goal}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[styles.group, styles.topBorder, { borderTopColor: colors.borderSubtle }]}>
          <AppText variant="label" style={styles.groupLabel}>
            TRAINING EXPERIENCE
          </AppText>
          <View
            style={[
              styles.segmentedRow,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.border,
                borderRadius: tokens.radius.md,
              },
            ]}>
            {EXPERIENCE_LEVELS.map((level) => {
              const isSelected = experienceLevel === level;
              return (
                <Pressable
                  key={level}
                  onPress={() => onSelectExperience(level)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  style={({ pressed }) => [
                    styles.segmentBtn,
                    {
                      backgroundColor: isSelected ? colors.accent : 'transparent',
                      borderRadius: tokens.radius.sm,
                      minHeight: tokens.layout.minTouchTarget - 6,
                      opacity: pressed ? 0.84 : 1,
                    },
                  ]}>
                  <AppText
                    variant="caption"
                    color={isSelected ? colors.onAccent : colors.textSecondary}
                    style={isSelected ? styles.activeText : styles.inactiveText}>
                    {level}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[styles.group, styles.topBorder, { borderTopColor: colors.borderSubtle }]}>
          <AppText variant="label" style={styles.groupLabel}>
            PREFERRED UNITS
          </AppText>
          <View
            style={[
              styles.segmentedRow,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.border,
                borderRadius: tokens.radius.md,
              },
            ]}>
            {UNIT_OPTIONS.map((unitOption) => {
              const isSelected = preferredUnit === unitOption.key;
              return (
                <Pressable
                  key={unitOption.key}
                  onPress={() => onSelectUnit(unitOption.key)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  style={({ pressed }) => [
                    styles.segmentBtn,
                    {
                      backgroundColor: isSelected ? colors.accent : 'transparent',
                      borderRadius: tokens.radius.sm,
                      minHeight: tokens.layout.minTouchTarget - 6,
                      opacity: pressed ? 0.84 : 1,
                    },
                  ]}>
                  <AppText
                    variant="caption"
                    color={isSelected ? colors.onAccent : colors.textSecondary}
                    style={isSelected ? styles.activeText : styles.inactiveText}>
                    {unitOption.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 18,
  },
  card: {
    gap: 14,
  },
  group: {
    gap: 8,
  },
  topBorder: {
    borderTopWidth: 1,
    paddingTop: 14,
  },
  groupLabel: {
    marginBottom: 2,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentedRow: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 4,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  inactiveText: {
    fontWeight: '500',
  },
  activeText: {
    fontWeight: '700',
  },
});

export default TrainingSetupCard;
