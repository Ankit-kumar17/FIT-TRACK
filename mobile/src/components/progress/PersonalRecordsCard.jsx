import { StyleSheet, View } from 'react-native';

import {
  AppCard,
  AppIcon,
  AppText,
  FilterChipRow,
  SectionHeader,
} from '@/src/components/common';
import { PR_MUSCLE_FILTERS } from '@/src/features/progress/data/progressMockData';
import { calculateEstimated1RM } from '@/src/features/progress/utils/progressCalculations';
import { useTheme } from '@/src/hooks/useTheme';

export function PersonalRecordsCard({
  records = [],
  selectedMuscle,
  onSelectMuscle,
  unit = 'kg',
}) {
  const { colors, tokens } = useTheme();

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Personal Records"
        subtitle={`${records.length} recorded milestones`}
      />

      <FilterChipRow
        options={PR_MUSCLE_FILTERS}
        selectedValue={selectedMuscle}
        onSelect={onSelectMuscle}
        style={styles.filters}
      />

      <AppCard style={styles.card}>
        {records.length === 0 ? (
          <AppText variant="caption" color={colors.textMuted} style={styles.emptyText}>
            No personal records recorded for {selectedMuscle}.
          </AppText>
        ) : (
          records.map((pr, index) => {
            const est1RM = calculateEstimated1RM(pr.weightKg, pr.reps);
            return (
              <View
                key={pr.id}
                style={[
                  styles.prRow,
                  index < records.length - 1 && {
                    borderBottomWidth: StyleSheet.hairlineWidth,
                    borderBottomColor: colors.borderSubtle,
                    paddingBottom: 10,
                  },
                ]}>
                <View style={styles.prLeft}>
                  <View
                    style={[
                      styles.trophyBox,
                      {
                        backgroundColor: colors.surfaceElevated,
                        borderRadius: tokens.radius.sm,
                      },
                    ]}>
                    <AppIcon name="trophy" size={16} color={colors.warning} />
                  </View>
                  <View style={styles.prInfo}>
                    <AppText variant="bodyMedium" numberOfLines={1}>
                      {pr.exercise}
                    </AppText>
                    <AppText variant="caption" color={colors.textMuted}>
                      {pr.muscleGroup} • {pr.date} • Est. 1RM {est1RM} {unit}
                    </AppText>
                  </View>
                </View>

                <View style={styles.prRight}>
                  <AppText variant="section" style={styles.prScore}>
                    {pr.weightKg} {unit} × {pr.reps}
                  </AppText>
                  <AppText variant="caption" color={colors.accentText} style={styles.prGain}>
                    +{pr.gainKg} {unit}
                  </AppText>
                </View>
              </View>
            );
          })
        )}
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 18,
  },
  filters: {
    marginBottom: 10,
  },
  card: {
    gap: 10,
  },
  emptyText: {
    textAlign: 'center',
    paddingVertical: 12,
  },
  prRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  prLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  trophyBox: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prInfo: {
    flex: 1,
    gap: 2,
  },
  prRight: {
    alignItems: 'flex-end',
    gap: 1,
  },
  prScore: {
    fontVariant: ['tabular-nums'],
  },
  prGain: {
    fontSize: 11,
    fontWeight: '700',
  },
});

export default PersonalRecordsCard;
