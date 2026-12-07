import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText } from '@/src/components/common';
import { REST_TIMER_PRESETS } from '@/src/features/workout/data/workoutMockData';
import { formatTimerSeconds } from '@/src/features/workout/utils/workoutCalculations';
import { useTheme } from '@/src/hooks/useTheme';

export function RestTimerBar({
  presetSeconds,
  remainingSeconds,
  isRunning,
  autoStart,
  onToggleAutoStart,
  onToggleRun,
  onReset,
  onAddSeconds,
  onSelectPreset,
}) {
  const { colors, tokens } = useTheme();
  const isFinished = remainingSeconds === 0;

  return (
    <AppCard variant="elevated" padding="md" style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.timerDisplay}>
          <View
            style={[
              styles.timerIcon,
              {
                backgroundColor: isRunning ? colors.accentSoft : colors.surface,
                borderColor: isRunning ? colors.accentBorder : colors.border,
                borderRadius: tokens.radius.sm,
              },
            ]}>
            <AppIcon
              name="timer"
              size={16}
              color={isRunning ? colors.accentText : colors.textSecondary}
            />
          </View>
          <View>
            <AppText variant="caption" color={colors.textSecondary}>
              Rest Timer {isFinished ? '• Ready' : isRunning ? '• Running' : '• Paused'}
            </AppText>
            <AppText
              variant="metric"
              color={isRunning ? colors.accentText : isFinished ? colors.success : colors.text}>
              {formatTimerSeconds(remainingSeconds)}
            </AppText>
          </View>
        </View>

        <View style={styles.controlsRow}>
          <Pressable
            onPress={() => onAddSeconds(15)}
            accessibilityRole="button"
            accessibilityLabel="Add 15 seconds to rest timer"
            style={({ pressed }) => [
              styles.controlBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: tokens.radius.sm,
                minHeight: tokens.layout.minTouchTarget - 6,
                opacity: pressed ? 0.78 : 1,
              },
            ]}>
            <AppText variant="caption" color={colors.text} style={styles.btnText}>
              +15s
            </AppText>
          </Pressable>

          <Pressable
            onPress={onToggleRun}
            accessibilityRole="button"
            accessibilityLabel={isRunning ? 'Pause rest timer' : 'Start rest timer'}
            style={({ pressed }) => [
              styles.controlBtn,
              {
                backgroundColor: isRunning ? colors.surface : colors.accent,
                borderColor: isRunning ? colors.border : colors.accent,
                borderRadius: tokens.radius.sm,
                minWidth: tokens.layout.minTouchTarget,
                minHeight: tokens.layout.minTouchTarget - 6,
                opacity: pressed ? 0.8 : 1,
              },
            ]}>
            <AppIcon
              name={isRunning ? 'pause' : 'play'}
              size={16}
              color={isRunning ? colors.text : colors.onAccent}
            />
          </Pressable>

          <Pressable
            onPress={onReset}
            accessibilityRole="button"
            accessibilityLabel="Reset rest timer"
            style={({ pressed }) => [
              styles.controlBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: tokens.radius.sm,
                minWidth: tokens.layout.minTouchTarget - 4,
                minHeight: tokens.layout.minTouchTarget - 6,
                opacity: pressed ? 0.78 : 1,
              },
            ]}>
            <AppIcon name="replay" size={16} color={colors.textSecondary} />
          </Pressable>
        </View>
      </View>

      <View style={styles.presetsRow}>
        <View style={styles.presetChips}>
          {REST_TIMER_PRESETS.map((seconds) => {
            const isSelected = presetSeconds === seconds;
            return (
              <Pressable
                key={seconds}
                onPress={() => onSelectPreset(seconds)}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                style={({ pressed }) => [
                  styles.presetChip,
                  {
                    backgroundColor: isSelected ? colors.accentSoft : colors.surface,
                    borderColor: isSelected ? colors.accentBorder : colors.borderSubtle,
                    borderRadius: tokens.radius.pill,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}>
                <AppText
                  variant="caption"
                  color={isSelected ? colors.accentText : colors.textSecondary}
                  style={styles.presetText}>
                  {seconds}s
                </AppText>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={() => onToggleAutoStart(!autoStart)}
          accessibilityRole="switch"
          accessibilityState={{ checked: autoStart }}
          style={({ pressed }) => [
            styles.autoChip,
            {
              backgroundColor: autoStart ? colors.accentSoft : colors.surface,
              borderColor: autoStart ? colors.accentBorder : colors.borderSubtle,
              borderRadius: tokens.radius.pill,
              opacity: pressed ? 0.8 : 1,
            },
          ]}>
          <AppText
            variant="caption"
            color={autoStart ? colors.accentText : colors.textMuted}
            style={styles.presetText}>
            Auto {autoStart ? 'ON' : 'OFF'}
          </AppText>
        </Pressable>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  timerDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  timerIcon: {
    width: 34,
    height: 34,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  controlBtn: {
    borderWidth: 1,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontWeight: '700',
  },
  presetsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  presetChips: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  presetChip: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  autoChip: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  presetText: {
    fontSize: 11,
    fontWeight: '700',
  },
});

export default RestTimerBar;
