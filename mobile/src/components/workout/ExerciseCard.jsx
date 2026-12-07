import { memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppCard, AppIcon, AppText } from '@/src/components/common';
import {
  calculateExerciseVolume,
  parseNumericInput,
} from '@/src/features/workout/utils/workoutCalculations';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

function ExerciseCardComponent({
  exercise,
  unit = 'kg',
  onToggleSet,
  onChangeSetField,
  onAddSet,
  onRemoveSet,
  onRemoveExercise,
}) {
  const { colors, tokens } = useTheme();
  const exerciseVolume = calculateExerciseVolume(exercise.sets);
  const completedCount = exercise.sets.filter((s) => s.completed).length;

  const hasNewPr = exercise.sets.some(
    (set) =>
      set.completed &&
      exercise.personalRecord?.weight &&
      parseNumericInput(set.weight) > exercise.personalRecord.weight
  );

  return (
    <AppCard style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <View style={styles.nameRow}>
            <AppText variant="subtitle" style={styles.name}>
              {exercise.name}
            </AppText>
            {hasNewPr ? (
              <View
                style={[
                  styles.newPrBadge,
                  {
                    backgroundColor: colors.accent,
                    borderRadius: tokens.radius.pill,
                  },
                ]}>
                <AppText variant="caption" color={colors.onAccent} style={styles.newPrText}>
                  NEW PR
                </AppText>
              </View>
            ) : null}
          </View>
          <View style={styles.metaRow}>
            <View
              style={[
                styles.muscleBadge,
                {
                  backgroundColor: colors.accentSoft,
                  borderColor: colors.accentBorder,
                  borderRadius: tokens.radius.pill,
                },
              ]}>
              <AppText variant="caption" color={colors.accentText} style={styles.muscleText}>
                {exercise.muscleGroup}
              </AppText>
            </View>
            <AppText variant="caption" color={colors.textMuted}>
              {exercise.equipment}
            </AppText>
            <AppText variant="caption" color={colors.textMuted}>
              • {completedCount}/{exercise.sets.length} sets
            </AppText>
          </View>
        </View>

        <Pressable
          onPress={() => onRemoveExercise(exercise.id)}
          accessibilityRole="button"
          accessibilityLabel={`Remove ${exercise.name} from workout`}
          hitSlop={8}
          style={({ pressed }) => [
            styles.iconButton,
            {
              backgroundColor: colors.surfaceElevated,
              borderRadius: tokens.radius.sm,
              opacity: pressed ? 0.7 : 1,
            },
          ]}>
          <AppIcon name="trash" size={16} color={colors.textMuted} />
        </Pressable>
      </View>

      <View
        style={[
          styles.historyBanner,
          {
            backgroundColor: colors.surfaceMuted,
            borderColor: colors.borderSubtle,
            borderRadius: tokens.radius.md,
          },
        ]}>
        <View style={styles.historyLine}>
          <AppIcon name="history" size={14} color={colors.textSecondary} />
          <AppText variant="caption" color={colors.textSecondary} style={styles.historyText} numberOfLines={1}>
            Prev: {exercise.previousSummary}
          </AppText>
        </View>

        <View style={styles.prVolumeRow}>
          <View style={styles.prTag}>
            <AppIcon name="trophy" size={13} color={colors.warning} />
            <AppText variant="caption" color={colors.text} style={styles.prText}>
              PR {exercise.personalRecord?.label || '—'}
            </AppText>
          </View>
          <AppText variant="caption" color={colors.accentText} style={styles.volumeText}>
            Volume: {formatNumber(exerciseVolume)} {unit}
          </AppText>
        </View>
      </View>

      <View style={styles.tableHeader}>
        <AppText variant="caption" color={colors.textMuted} style={styles.colSet}>
          SET
        </AppText>
        <AppText variant="caption" color={colors.textMuted} style={styles.colPrev}>
          PREV
        </AppText>
        <AppText variant="caption" color={colors.textMuted} style={styles.colInput}>
          {unit.toUpperCase()}
        </AppText>
        <AppText variant="caption" color={colors.textMuted} style={styles.colInput}>
          REPS
        </AppText>
        <AppText variant="caption" color={colors.textMuted} style={styles.colCheck}>
          DONE
        </AppText>
      </View>

      <View style={styles.setsContainer}>
        {exercise.sets.map((set, index) => {
          const isCompleted = Boolean(set.completed);
          return (
            <View
              key={set.id}
              style={[
                styles.setRow,
                {
                  backgroundColor: isCompleted ? colors.accentSoft : colors.surfaceMuted,
                  borderColor: isCompleted ? colors.accentBorder : colors.borderSubtle,
                  borderRadius: tokens.radius.md,
                },
              ]}>
              <View style={styles.colSet}>
                <AppText
                  variant="bodyMedium"
                  color={isCompleted ? colors.accentText : colors.text}>
                  {index + 1}
                </AppText>
              </View>

              <View style={styles.colPrev}>
                <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
                  {set.previous || '—'}
                </AppText>
              </View>

              <View style={styles.colInput}>
                <TextInput
                  value={set.weight}
                  onChangeText={(text) =>
                    onChangeSetField(exercise.id, set.id, 'weight', text)
                  }
                  keyboardType="decimal-pad"
                  returnKeyType="done"
                  selectTextOnFocus
                  maxLength={6}
                  accessibilityLabel={`Set ${index + 1} weight in ${unit}`}
                  style={[
                    styles.inputBox,
                    tokens.typography.bodyMedium,
                    {
                      backgroundColor: colors.surface,
                      borderColor: isCompleted ? colors.accentBorder : colors.border,
                      borderRadius: tokens.radius.sm,
                      color: colors.text,
                    },
                  ]}
                />
              </View>

              <View style={styles.colInput}>
                <TextInput
                  value={set.reps}
                  onChangeText={(text) =>
                    onChangeSetField(exercise.id, set.id, 'reps', text)
                  }
                  keyboardType="number-pad"
                  returnKeyType="done"
                  selectTextOnFocus
                  maxLength={4}
                  accessibilityLabel={`Set ${index + 1} repetitions`}
                  style={[
                    styles.inputBox,
                    tokens.typography.bodyMedium,
                    {
                      backgroundColor: colors.surface,
                      borderColor: isCompleted ? colors.accentBorder : colors.border,
                      borderRadius: tokens.radius.sm,
                      color: colors.text,
                    },
                  ]}
                />
              </View>

              <View style={[styles.colCheck, styles.actionGroup]}>
                <Pressable
                  onPress={() => onToggleSet(exercise.id, set.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isCompleted }}
                  accessibilityLabel={`Mark set ${index + 1} ${isCompleted ? 'incomplete' : 'completed'}`}
                  style={({ pressed }) => [
                    styles.checkButton,
                    {
                      backgroundColor: isCompleted ? colors.accent : colors.surface,
                      borderColor: isCompleted ? colors.accent : colors.border,
                      borderRadius: tokens.radius.sm,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}>
                  <AppIcon
                    name="check"
                    size={16}
                    color={isCompleted ? colors.onAccent : colors.textMuted}
                  />
                </Pressable>

                {exercise.sets.length > 1 ? (
                  <Pressable
                    onPress={() => onRemoveSet(exercise.id, set.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`Delete set ${index + 1}`}
                    hitSlop={6}
                    style={({ pressed }) => [
                      styles.removeSetBtn,
                      { opacity: pressed ? 0.6 : 1 },
                    ]}>
                    <AppIcon name="close" size={13} color={colors.textMuted} />
                  </Pressable>
                ) : null}
              </View>
            </View>
          );
        })}
      </View>

      <Pressable
        onPress={() => onAddSet(exercise.id)}
        accessibilityRole="button"
        accessibilityLabel={`Add set to ${exercise.name}`}
        style={({ pressed }) => [
          styles.addSetButton,
          {
            backgroundColor: colors.surfaceElevated,
            borderColor: colors.border,
            borderRadius: tokens.radius.md,
            minHeight: tokens.layout.minTouchTarget - 4,
            opacity: pressed ? 0.8 : 1,
          },
        ]}>
        <AppIcon name="add" size={16} color={colors.accentText} />
        <AppText variant="caption" color={colors.accentText} style={styles.addSetText}>
          Add Set
        </AppText>
      </Pressable>
    </AppCard>
  );
}

export const ExerciseCard = memo(ExerciseCardComponent);

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 10,
  },
  titleBlock: {
    flex: 1,
    gap: 6,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  name: {
    flexShrink: 1,
  },
  newPrBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  newPrText: {
    fontSize: 10,
    fontWeight: '800',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  muscleBadge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  muscleText: {
    fontSize: 11,
    fontWeight: '700',
  },
  iconButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyBanner: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 6,
    marginBottom: 12,
  },
  historyLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  historyText: {
    flex: 1,
  },
  prVolumeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  prTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  prText: {
    fontWeight: '600',
  },
  volumeText: {
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    marginBottom: 6,
  },
  setsContainer: {
    gap: 8,
    marginBottom: 10,
  },
  setRow: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    minHeight: 48,
  },
  colSet: {
    width: 32,
    alignItems: 'center',
    textAlign: 'center',
  },
  colPrev: {
    flex: 1.1,
    paddingRight: 6,
  },
  colInput: {
    flex: 1,
    paddingHorizontal: 4,
    textAlign: 'center',
  },
  colCheck: {
    width: 66,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  actionGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 6,
  },
  inputBox: {
    borderWidth: 1,
    height: 36,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
    paddingHorizontal: 4,
  },
  checkButton: {
    width: 36,
    height: 36,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeSetBtn: {
    width: 22,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addSetButton: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  addSetText: {
    fontWeight: '700',
  },
});

export default ExerciseCard;
