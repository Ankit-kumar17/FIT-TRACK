import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

export function MealSectionCard({
  section,
  entries = [],
  totals,
  onPressAdd,
  onRemoveEntry,
}) {
  const { colors, tokens } = useTheme();

  return (
    <AppCard style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.mealTitleGroup}>
          <View
            style={[
              styles.iconBox,
              {
                backgroundColor: colors.surfaceElevated,
                borderRadius: tokens.radius.sm,
              },
            ]}>
            <AppIcon name={section.icon} size={17} color={colors.accentText} />
          </View>
          <View>
            <AppText variant="subtitle">{section.label}</AppText>
            <AppText variant="caption" color={colors.textMuted}>
              {entries.length > 0
                ? `${formatNumber(totals.calories)} kcal • P ${Math.round(totals.protein)}g • C ${Math.round(totals.carbs)}g • F ${Math.round(totals.fat)}g`
                : `${section.timeHint} • No foods logged`}
            </AppText>
          </View>
        </View>

        <Pressable
          onPress={() => onPressAdd(section.key)}
          accessibilityRole="button"
          accessibilityLabel={`Log food to ${section.label}`}
          style={({ pressed }) => [
            styles.addButton,
            {
              backgroundColor: colors.accentSoft,
              borderColor: colors.accentBorder,
              borderRadius: tokens.radius.md,
              minHeight: tokens.layout.minTouchTarget - 4,
              opacity: pressed ? 0.8 : 1,
            },
          ]}>
          <AppIcon name="add" size={16} color={colors.accentText} />
          <AppText variant="caption" color={colors.accentText} style={styles.addText}>
            Log
          </AppText>
        </Pressable>
      </View>

      {entries.length > 0 ? (
        <View style={[styles.entriesList, { borderTopColor: colors.borderSubtle }]}>
          {entries.map((entry) => (
            <View
              key={entry.id}
              style={[
                styles.entryRow,
                {
                  backgroundColor: colors.surfaceMuted,
                  borderColor: colors.borderSubtle,
                  borderRadius: tokens.radius.md,
                },
              ]}>
              <View style={styles.entryInfo}>
                <AppText variant="bodyMedium" numberOfLines={1}>
                  {entry.name}
                </AppText>
                <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
                  {entry.serving} • P {entry.protein}g • C {entry.carbs}g • F {entry.fat}g
                </AppText>
              </View>

              <View style={styles.entryRight}>
                <AppText variant="bodyMedium" style={styles.entryCalories}>
                  {formatNumber(entry.calories)}
                </AppText>
                <AppText variant="caption" color={colors.textMuted}>
                  kcal
                </AppText>
                <Pressable
                  onPress={() => onRemoveEntry(section.key, entry.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${entry.name} from ${section.label}`}
                  hitSlop={8}
                  style={({ pressed }) => [
                    styles.removeBtn,
                    {
                      backgroundColor: colors.surface,
                      borderRadius: tokens.radius.pill,
                      opacity: pressed ? 0.7 : 1,
                    },
                  ]}>
                  <AppIcon name="close" size={13} color={colors.textSecondary} />
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  mealTitleGroup: {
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
  addButton: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 12,
  },
  addText: {
    fontWeight: '700',
  },
  entriesList: {
    borderTopWidth: 1,
    marginTop: 12,
    paddingTop: 10,
    gap: 8,
  },
  entryRow: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  entryInfo: {
    flex: 1,
    gap: 2,
  },
  entryRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  entryCalories: {
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  removeBtn: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
});

export default MealSectionCard;
