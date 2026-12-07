import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/src/hooks/useTheme';

export function AppCard({
  children,
  variant = 'default',
  padding = 'lg',
  style,
  ...rest
}) {
  const { colors, tokens } = useTheme();
  const resolvedPadding =
    typeof padding === 'number' ? padding : tokens.spacing[padding] ?? tokens.spacing.lg;

  const variantStyle = {
    default: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
    },
    elevated: {
      backgroundColor: colors.surfaceElevated,
      borderColor: colors.border,
    },
    muted: {
      backgroundColor: colors.surfaceMuted,
      borderColor: colors.borderSubtle,
    },
    accent: {
      backgroundColor: colors.accentSoft,
      borderColor: colors.accentBorder,
    },
  }[variant] || {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  };

  return (
    <View
      style={[
        styles.card,
        {
          borderRadius: tokens.radius.lg,
          padding: resolvedPadding,
        },
        variantStyle,
        style,
      ]}
      {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
  },
});

export default AppCard;
