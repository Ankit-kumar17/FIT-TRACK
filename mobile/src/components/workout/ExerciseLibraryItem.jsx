import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';

function ExerciseLibraryItemComponent({
  exercise,
  isAdded,
  onAdd,
  onRemove,
}) {
  const { colors, tokens } = useTheme();

  return (
    <AppCard padding="md" style={styles.card}>
      <View style={styles.row}>
        <View style={styles.infoBlock}>
          <AppText variant="section" numberOfLines={1}>
            {exercise.name}
          </AppText>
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
            <View style={styles.prTag}>
              <AppIcon name="trophy" size={12} color={colors.warning} />
              <AppText variant="caption" color={colors.textSecondary}>
                {exercise.personalRecord?.label}
              </AppText>
            </View>
          </View>
          <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
            Prev: {exercise.previousSummary}
          </AppText>
        </View>

        <Pressable
          onPress={() => (isAdded ? onRemove(exercise.id) : onAdd(exercise))}
          accessibilityRole="button"
          accessibilityLabel={
            isAdded ? `Remove ${exercise.name} from active workout` : `Add ${exercise.name} to active workout`
          }
          style={({ pressed }) => [
            styles.actionButton,
            {
              backgroundColor: isAdded ? colors.accentSoft : colors.accent,
              borderColor: isAdded ? colors.accentBorder : colors.accent,
              borderRadius: tokens.radius.md,
              minHeight: tokens.layout.minTouchTarget,
              opacity: pressed ? 0.82 : 1,
            },
          ]}>
          <AppIcon
            name={isAdded ? 'check' : 'add'}
            size={16}
            color={isAdded ? colors.accentText : colors.onAccent}
          />
          <AppText
            variant="caption"
            color={isAdded ? colors.accentText : colors.onAccent}
            style={styles.actionText}>
            {isAdded ? 'Added' : 'Add'}
          </AppText>
        </Pressable>
      </View>
    </AppCard>
  );
}

export const ExerciseLibraryItem = memo(ExerciseLibraryItemComponent);

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  infoBlock: {
    flex: 1,
    gap: 5,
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
  prTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionButton: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 12,
    minWidth: 78,
  },
  actionText: {
    fontWeight: '700',
  },
});

export default ExerciseLibraryItem;
