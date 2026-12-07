import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppIcon, AppText } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';

export function TodayWorkoutCard({
  workout,
  canSwapWorkout = false,
  onSwapWorkout,
  onStartWorkout,
}) {
  const { colors, tokens } = useTheme();
  const [showExercises, setShowExercises] = useState(false);

  if (!workout) {
    return null;
  }

  return (
    <AppCard variant="elevated" style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.tagRow}>
          <AppText variant="label" color={colors.accentText}>
            TODAY&apos;S WORKOUT
          </AppText>
          <View
            style={[
              styles.splitPill,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accentBorder,
                borderRadius: tokens.radius.pill,
              },
            ]}>
            <AppText variant="caption" color={colors.accentText} style={styles.splitText}>
              {workout.splitTag}
            </AppText>
          </View>
        </View>

        {canSwapWorkout ? (
          <Pressable
            onPress={onSwapWorkout}
            accessibilityRole="button"
            accessibilityLabel="Switch today's workout template"
            hitSlop={8}
            style={({ pressed }) => [
              styles.swapButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: tokens.radius.pill,
                opacity: pressed ? 0.75 : 1,
              },
            ]}>
            <AppIcon name="tune" size={13} color={colors.textSecondary} />
            <AppText variant="caption" color={colors.textSecondary} style={styles.swapText}>
              Swap
            </AppText>
          </Pressable>
        ) : null}
      </View>

      <AppText variant="title" style={styles.workoutName}>
        {workout.name}
      </AppText>

      <View style={styles.muscleRow}>
        {workout.muscleGroups.map((muscle) => (
          <View
            key={muscle}
            style={[
              styles.muscleChip,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: tokens.radius.pill,
              },
            ]}>
            <AppText variant="caption" color={colors.textSecondary} style={styles.muscleText}>
              {muscle}
            </AppText>
          </View>
        ))}
      </View>

      <View
        style={[
          styles.metaStrip,
          {
            backgroundColor: colors.surface,
            borderColor: colors.borderSubtle,
            borderRadius: tokens.radius.md,
          },
        ]}>
        <View style={styles.metaItem}>
          <AppIcon name="workout" size={15} color={colors.accentText} />
          <AppText variant="bodyMedium">{workout.exerciseCount} exercises</AppText>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.metaItem}>
          <AppIcon name="checkCircle" size={15} color={colors.accentText} />
          <AppText variant="bodyMedium">{workout.setCount} sets</AppText>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.metaItem}>
          <AppIcon name="timer" size={15} color={colors.accentText} />
          <AppText variant="bodyMedium">{workout.durationMinutes} min</AppText>
        </View>
      </View>

      {workout.exercisesPreview?.length > 0 ? (
        <View style={styles.previewSection}>
          <Pressable
            onPress={() => setShowExercises((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel="Toggle workout exercise preview"
            style={({ pressed }) => [
              styles.previewToggle,
              {
                minHeight: tokens.layout.minTouchTarget - 8,
                opacity: pressed ? 0.75 : 1,
              },
            ]}>
            <AppText variant="caption" color={colors.textSecondary} style={styles.previewLabel}>
              {showExercises ? 'Hide exercise plan' : 'Preview planned exercises'}
            </AppText>
            <AppIcon
              name={showExercises ? 'chevronUp' : 'chevronDown'}
              size={18}
              color={colors.textSecondary}
            />
          </Pressable>

          {showExercises ? (
            <View
              style={[
                styles.exerciseList,
                {
                  borderTopColor: colors.borderSubtle,
                },
              ]}>
              {workout.exercisesPreview.map((exercise, index) => (
                <View key={exercise.name} style={styles.exerciseRow}>
                  <AppText variant="caption" color={colors.text} style={styles.exerciseName}>
                    {index + 1}. {exercise.name}
                  </AppText>
                  <AppText variant="caption" color={colors.textMuted}>
                    {exercise.prescription}
                  </AppText>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      ) : null}

      <AppButton
        title="Start Workout"
        icon="play"
        onPress={onStartWorkout}
        fullWidth
        style={styles.startButton}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  splitPill: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  splitText: {
    fontSize: 11,
    fontWeight: '600',
  },
  swapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  swapText: {
    fontSize: 12,
    fontWeight: '600',
  },
  workoutName: {
    marginBottom: 10,
  },
  muscleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  muscleChip: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  muscleText: {
    fontSize: 12,
    fontWeight: '500',
  },
  metaStrip: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  divider: {
    width: 1,
    height: 16,
  },
  previewSection: {
    marginTop: 10,
  },
  previewToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  previewLabel: {
    fontWeight: '600',
  },
  exerciseList: {
    borderTopWidth: 1,
    paddingTop: 8,
    marginTop: 4,
    gap: 6,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  exerciseName: {
    fontWeight: '500',
    flex: 1,
  },
  startButton: {
    marginTop: 12,
  },
});

export default TodayWorkoutCard;
