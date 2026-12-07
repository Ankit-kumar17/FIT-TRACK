import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/src/components/common/AppIcon';
import { AppText } from '@/src/components/common/AppText';
import { useTheme } from '@/src/hooks/useTheme';

export function AppButton({
  title,
  onPress,
  variant = 'primary',
  icon,
  iconPosition = 'left',
  disabled = false,
  fullWidth = false,
  style,
  accessibilityLabel,
}) {
  const { colors, tokens } = useTheme();

  const palette = {
    primary: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
      textColor: colors.onAccent,
    },
    secondary: {
      backgroundColor: colors.surfaceElevated,
      borderColor: colors.border,
      textColor: colors.text,
    },
    ghost: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      textColor: colors.accentText,
    },
  }[variant] || {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
    textColor: colors.onAccent,
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
          borderRadius: tokens.radius.md,
          minHeight: tokens.layout.minTouchTarget,
          paddingHorizontal: tokens.spacing.lg,
          opacity: disabled ? 0.5 : pressed ? 0.82 : 1,
          transform: [{ scale: pressed && !disabled ? 0.985 : 1 }],
        },
        fullWidth && styles.fullWidth,
        style,
      ]}>
      <View style={styles.content}>
        {icon && iconPosition === 'left' ? (
          <AppIcon name={icon} size={18} color={palette.textColor} />
        ) : null}
        <AppText variant="section" color={palette.textColor}>
          {title}
        </AppText>
        {icon && iconPosition === 'right' ? (
          <AppIcon name={icon} size={18} color={palette.textColor} />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});

export default AppButton;
