import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/src/hooks/useTheme';

export function ProgressBar({
  progress = 0,
  color,
  trackColor,
  height = 8,
  style,
}) {
  const { colors, tokens } = useTheme();
  const clamped = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const fillColor = color ?? colors.accent;
  const resolvedTrack = trackColor ?? colors.surfaceMuted;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[
        styles.track,
        {
          height,
          backgroundColor: resolvedTrack,
          borderRadius: tokens.radius.pill,
        },
        style,
      ]}>
      <View
        style={[
          styles.fill,
          {
            width: `${clamped * 100}%`,
            backgroundColor: fillColor,
            borderRadius: tokens.radius.pill,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});

export default ProgressBar;
