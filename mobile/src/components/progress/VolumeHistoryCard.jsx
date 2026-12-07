import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppText, SectionHeader } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

function formatCompactKg(value) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
  }
  return String(Math.round(value));
}

export function VolumeHistoryCard({
  series = [],
  selectedPoint,
  onSelectPoint,
  reportPeriod,
  unit = 'kg',
}) {
  const { colors, tokens } = useTheme();
  const maxVolume = Math.max(1000, ...series.map((item) => item.volumeKg));
  const axisTop = Math.ceil(maxVolume / 1000) * 1000;
  const axisMid = Math.round(axisTop / 2);

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Training Volume History"
        subtitle={
          reportPeriod === 'monthly'
            ? 'Last 6 months • Tap a bar for details'
            : 'Last 6 weeks • Tap a bar for details'
        }
      />

      <AppCard>
        <View style={styles.chartRow}>
          <View style={styles.yAxis}>
            <AppText variant="caption" color={colors.textMuted} style={styles.axisLabel}>
              {formatCompactKg(axisTop)}
            </AppText>
            <AppText variant="caption" color={colors.textMuted} style={styles.axisLabel}>
              {formatCompactKg(axisMid)}
            </AppText>
            <AppText variant="caption" color={colors.textMuted} style={styles.axisLabel}>
              0
            </AppText>
          </View>

          <View style={styles.plotArea}>
            <View style={styles.gridLines} pointerEvents="none">
              <View style={[styles.gridLine, { borderTopColor: colors.borderSubtle }]} />
              <View style={[styles.gridLine, { borderTopColor: colors.borderSubtle }]} />
              <View style={[styles.gridLine, { borderTopColor: colors.borderSubtle }]} />
            </View>

            <View style={styles.barsRow}>
              {series.map((point, index) => {
                const isSelected = selectedPoint?.id === point.id;
                const isLatest = index === series.length - 1;
                const heightPercent = Math.max(
                  12,
                  Math.round((point.volumeKg / axisTop) * 100)
                );

                return (
                  <Pressable
                    key={point.id}
                    onPress={() => onSelectPoint(point.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`${point.label}: ${formatNumber(point.volumeKg)} ${unit}`}
                    style={styles.barColumn}>
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          {
                            height: `${heightPercent}%`,
                            backgroundColor:
                              isSelected || isLatest ? colors.accent : colors.surfaceElevated,
                            borderColor: isSelected ? colors.text : colors.border,
                            borderWidth: isSelected ? 1.5 : 1,
                            borderRadius: tokens.radius.sm,
                          },
                        ]}
                      />
                    </View>
                    <AppText
                      variant="caption"
                      color={isSelected ? colors.text : colors.textMuted}
                      numberOfLines={1}
                      style={[
                        styles.xLabel,
                        isSelected && styles.xLabelActive,
                      ]}>
                      {point.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {selectedPoint ? (
          <View
            style={[
              styles.detailBox,
              {
                backgroundColor: colors.surfaceMuted,
                borderColor: colors.borderSubtle,
                borderRadius: tokens.radius.md,
              },
            ]}>
            <View style={styles.detailLeft}>
              <AppText variant="bodyMedium">{selectedPoint.label}</AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {selectedPoint.sessions} workouts • {selectedPoint.delta} vs prior
              </AppText>
            </View>
            <AppText variant="subtitle" color={colors.accentText} style={styles.volumeValue}>
              {formatNumber(selectedPoint.volumeKg)} {unit}
            </AppText>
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
  chartRow: {
    flexDirection: 'row',
    height: 150,
    gap: 8,
    marginBottom: 12,
  },
  yAxis: {
    width: 34,
    justifyContent: 'space-between',
    paddingBottom: 22,
  },
  axisLabel: {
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
    top: 4,
    bottom: 22,
    left: 0,
    right: 0,
    justifyContent: 'space-between',
  },
  gridLine: {
    borderTopWidth: 1,
  },
  barsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  barColumn: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barTrack: {
    flex: 1,
    width: '100%',
    maxWidth: 32,
    justifyContent: 'flex-end',
    marginBottom: 6,
  },
  barFill: {
    width: '100%',
  },
  xLabel: {
    fontSize: 10,
    height: 16,
  },
  xLabelActive: {
    fontWeight: '700',
  },
  detailBox: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  detailLeft: {
    flex: 1,
    gap: 2,
  },
  volumeValue: {
    fontVariant: ['tabular-nums'],
  },
});

export default VolumeHistoryCard;
