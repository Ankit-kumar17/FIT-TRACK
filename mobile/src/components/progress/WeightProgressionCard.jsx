import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppIcon,
  AppText,
  ProgressBar,
  SectionHeader,
} from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';

function sanitizeDecimal(text) {
  const cleaned = String(text ?? '').replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  if (parts.length <= 1) return cleaned;
  return `${parts[0]}.${parts.slice(1).join('')}`;
}

export function WeightProgressionCard({
  entries = [],
  summary,
  targetWeightKg,
  selectedEntry,
  onSelectEntry,
  onAddWeight,
  unit = 'kg',
}) {
  const { colors, tokens } = useTheme();
  const [showLogInput, setShowLogInput] = useState(false);
  const [showHistoryList, setShowHistoryList] = useState(false);
  const [weightInput, setWeightInput] = useState('');
  const [inputError, setInputError] = useState('');

  const minAxis = Math.floor((summary.minKg - 0.6) * 10) / 10;
  const maxAxis = Math.ceil((summary.maxKg + 0.6) * 10) / 10;
  const midAxis = Math.round(((minAxis + maxAxis) / 2) * 10) / 10;
  const range = Math.max(0.5, maxAxis - minAxis);

  const deltaPrefix = summary.totalChangeKg > 0 ? '+' : '';
  const recentEntriesReversed = [...entries].reverse();

  const handleSaveWeight = () => {
    const result = onAddWeight(weightInput);
    if (!result.ok) {
      setInputError(result.error);
      return;
    }
    setInputError('');
    setWeightInput('');
    setShowLogInput(false);
  };

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Body Weight Progression"
        rightElement={
          <Pressable
            onPress={() => {
              setShowLogInput((prev) => !prev);
              setInputError('');
            }}
            accessibilityRole="button"
            accessibilityLabel="Log new body weight"
            style={({ pressed }) => [
              styles.logTrigger,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accentBorder,
                borderRadius: tokens.radius.pill,
                opacity: pressed ? 0.82 : 1,
              },
            ]}>
            <AppIcon name={showLogInput ? 'close' : 'add'} size={14} color={colors.accentText} />
            <AppText variant="caption" color={colors.accentText} style={styles.logTriggerText}>
              {showLogInput ? 'Cancel' : 'Log Weight'}
            </AppText>
          </Pressable>
        }
      />

      <AppCard>
        <View style={styles.topSummary}>
          <View>
            <AppText variant="label">CURRENT WEIGHT</AppText>
            <View style={styles.currentRow}>
              <AppText variant="hero">{summary.currentKg.toFixed(1)}</AppText>
              <AppText variant="body" color={colors.textSecondary}>
                {' '}
                {unit}
              </AppText>
            </View>
          </View>

          <View style={styles.rightBadges}>
            <View
              style={[
                styles.deltaBadge,
                {
                  backgroundColor: colors.accentSoft,
                  borderColor: colors.accentBorder,
                  borderRadius: tokens.radius.pill,
                },
              ]}>
              <AppIcon
                name={summary.totalChangeKg <= 0 ? 'trendingDown' : 'trendingUp'}
                size={13}
                color={colors.accentText}
              />
              <AppText variant="caption" color={colors.accentText} style={styles.deltaText}>
                {deltaPrefix}
                {summary.totalChangeKg.toFixed(1)} {unit}
              </AppText>
            </View>
            <AppText variant="caption" color={colors.textMuted}>
              Target: {targetWeightKg.toFixed(1)} {unit}
            </AppText>
          </View>
        </View>

        {showLogInput ? (
          <View
            style={[
              styles.logBox,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.border,
                borderRadius: tokens.radius.md,
              },
            ]}>
            <View style={styles.logRow}>
              <TextInput
                value={weightInput}
                onChangeText={(text) => {
                  setInputError('');
                  setWeightInput(sanitizeDecimal(text));
                }}
                keyboardType="decimal-pad"
                placeholder={`Weight (${unit})`}
                placeholderTextColor={colors.textMuted}
                maxLength={6}
                returnKeyType="done"
                style={[
                  styles.weightInput,
                  tokens.typography.body,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    borderRadius: tokens.radius.sm,
                    color: colors.text,
                  },
                ]}
              />
              <AppButton title="Save" onPress={handleSaveWeight} style={styles.saveBtn} />
            </View>
            {inputError ? (
              <AppText variant="caption" color={colors.danger}>
                {inputError}
              </AppText>
            ) : null}
          </View>
        ) : null}

        <View style={styles.goalBarWrap}>
          <ProgressBar progress={summary.goalProgress} color={colors.accent} height={7} />
          <View style={styles.goalRow}>
            <AppText variant="caption" color={colors.textMuted}>
              Start: {summary.startKg.toFixed(1)} {unit}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              {Math.abs(summary.remainingToGoalKg).toFixed(1)} {unit}{' '}
              {summary.remainingToGoalKg > 0 ? 'to target' : 'past target'}
            </AppText>
          </View>
        </View>

        <View style={styles.chartContainer}>
          <View style={styles.yAxisColumn}>
            <AppText variant="caption" color={colors.textMuted} style={styles.axisText}>
              {maxAxis.toFixed(1)}
            </AppText>
            <AppText variant="caption" color={colors.textMuted} style={styles.axisText}>
              {midAxis.toFixed(1)}
            </AppText>
            <AppText variant="caption" color={colors.textMuted} style={styles.axisText}>
              {minAxis.toFixed(1)}
            </AppText>
          </View>

          <View style={styles.plotArea}>
            <View style={styles.gridLines} pointerEvents="none">
              <View style={[styles.gridLine, { borderTopColor: colors.borderSubtle }]} />
              <View style={[styles.gridLine, { borderTopColor: colors.borderSubtle }]} />
              <View style={[styles.gridLine, { borderTopColor: colors.borderSubtle }]} />
            </View>

            <View style={styles.pointsRow}>
              {entries.map((entry, index) => {
                const isSelected = selectedEntry?.id === entry.id;
                const normalized = Math.max(
                  0.12,
                  Math.min(0.95, (entry.weightKg - minAxis) / range)
                );
                const showDateLabel =
                  index === 0 || index === entries.length - 1 || isSelected || index % 2 === 1;

                return (
                  <Pressable
                    key={entry.id}
                    onPress={() => onSelectEntry(entry.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`${entry.fullDate}: ${entry.weightKg} ${unit}`}
                    style={styles.pointColumn}>
                    <View style={styles.stemArea}>
                      <View
                        style={[
                          styles.stemBar,
                          {
                            height: `${Math.round(normalized * 100)}%`,
                            backgroundColor: isSelected
                              ? colors.accentSoft
                              : colors.surfaceElevated,
                            borderColor: isSelected ? colors.accentBorder : 'transparent',
                            borderWidth: isSelected ? 1 : 0,
                            borderRadius: tokens.radius.sm,
                          },
                        ]}>
                        <View
                          style={[
                            styles.nodeDot,
                            {
                              backgroundColor: isSelected
                                ? colors.accent
                                : colors.textSecondary,
                              borderColor: colors.surface,
                              borderRadius: tokens.radius.pill,
                            },
                          ]}
                        />
                      </View>
                    </View>
                    <AppText
                      variant="caption"
                      color={isSelected ? colors.accentText : colors.textMuted}
                      numberOfLines={1}
                      style={[
                        styles.xLabel,
                        isSelected && styles.xLabelActive,
                      ]}>
                      {showDateLabel ? entry.dateLabel.split(' ')[1] || entry.dateLabel : ''}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {selectedEntry ? (
          <View
            style={[
              styles.inspectorStrip,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.borderSubtle,
                borderRadius: tokens.radius.md,
              },
            ]}>
            <AppText variant="bodyMedium">{selectedEntry.fullDate}</AppText>
            <AppText variant="bodyMedium" color={colors.accentText} style={styles.inspectorValue}>
              {selectedEntry.weightKg.toFixed(1)} {unit}
            </AppText>
          </View>
        ) : null}

        <Pressable
          onPress={() => setShowHistoryList((prev) => !prev)}
          accessibilityRole="button"
          accessibilityLabel="Toggle body weight history list"
          style={({ pressed }) => [
            styles.historyToggle,
            {
              borderTopColor: colors.borderSubtle,
              opacity: pressed ? 0.75 : 1,
            },
          ]}>
          <AppText variant="caption" color={colors.textSecondary} style={styles.historyToggleText}>
            {showHistoryList
              ? 'Hide body weight history'
              : `View body weight history (${entries.length} entries)`}
          </AppText>
          <AppIcon
            name={showHistoryList ? 'chevronUp' : 'chevronDown'}
            size={18}
            color={colors.textSecondary}
          />
        </Pressable>

        {showHistoryList ? (
          <View style={styles.historyList}>
            {recentEntriesReversed.map((entry, idx) => {
              const prevEntry = recentEntriesReversed[idx + 1];
              const stepDiff = prevEntry
                ? Math.round((entry.weightKg - prevEntry.weightKg) * 10) / 10
                : 0;

              return (
                <View
                  key={entry.id}
                  style={[
                    styles.historyRow,
                    { borderBottomColor: colors.borderSubtle },
                  ]}>
                  <AppText variant="caption" color={colors.textSecondary}>
                    {entry.fullDate}
                  </AppText>
                  <View style={styles.historyRight}>
                    {prevEntry ? (
                      <AppText
                        variant="caption"
                        color={stepDiff <= 0 ? colors.success : colors.warning}>
                        {stepDiff > 0 ? `+${stepDiff.toFixed(1)}` : stepDiff.toFixed(1)} {unit}
                      </AppText>
                    ) : null}
                    <AppText variant="bodyMedium" style={styles.historyWeight}>
                      {entry.weightKg.toFixed(1)} {unit}
                    </AppText>
                  </View>
                </View>
              );
            })}
          </View>
        ) : null}
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 18,
  },
  logTrigger: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  logTriggerText: {
    fontWeight: '700',
  },
  topSummary: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  currentRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 2,
  },
  rightBadges: {
    alignItems: 'flex-end',
    gap: 4,
  },
  deltaBadge: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  deltaText: {
    fontWeight: '700',
    fontSize: 12,
  },
  logBox: {
    borderWidth: 1,
    padding: 10,
    gap: 6,
    marginBottom: 12,
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  weightInput: {
    flex: 1,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 44,
    fontVariant: ['tabular-nums'],
  },
  saveBtn: {
    minWidth: 80,
  },
  goalBarWrap: {
    gap: 6,
    marginBottom: 16,
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chartContainer: {
    flexDirection: 'row',
    height: 142,
    gap: 8,
    marginBottom: 12,
  },
  yAxisColumn: {
    width: 34,
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  axisText: {
    fontSize: 11,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  plotArea: {
    flex: 1,
    position: 'relative',
  },
  gridLines: {
    position: 'absolute',
    top: 6,
    bottom: 22,
    left: 0,
    right: 0,
    justifyContent: 'space-between',
  },
  gridLine: {
    borderTopWidth: 1,
  },
  pointsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  pointColumn: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  stemArea: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 4,
  },
  stemBar: {
    width: 14,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  nodeDot: {
    width: 10,
    height: 10,
    borderWidth: 2,
    marginTop: -5,
  },
  xLabel: {
    fontSize: 10,
    height: 16,
    fontVariant: ['tabular-nums'],
  },
  xLabelActive: {
    fontWeight: '700',
  },
  inspectorStrip: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 10,
  },
  inspectorValue: {
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  historyToggle: {
    borderTopWidth: 1,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  historyToggleText: {
    fontWeight: '600',
  },
  historyList: {
    marginTop: 8,
    gap: 2,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 7,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  historyRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  historyWeight: {
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
});

export default WeightProgressionCard;
