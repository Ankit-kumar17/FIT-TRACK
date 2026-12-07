import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/src/components/common/AppIcon';
import { AppText } from '@/src/components/common/AppText';
import { useTheme } from '@/src/hooks/useTheme';

const THEME_OPTIONS = [
  { key: 'system', label: 'System', icon: 'system' },
  { key: 'dark', label: 'Dark', icon: 'moon' },
  { key: 'light', label: 'Light', icon: 'sun' },
];

export function ThemeToggleButton({ compact = false, style }) {
  const { isDark, colors, tokens, toggleTheme } = useTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      accessibilityRole="button"
      accessibilityLabel={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      style={({ pressed }) => [
        styles.toggleButton,
        {
          backgroundColor: colors.surfaceElevated,
          borderColor: colors.border,
          borderRadius: tokens.radius.pill,
          minHeight: tokens.layout.minTouchTarget,
          minWidth: tokens.layout.minTouchTarget,
          paddingHorizontal: compact ? 12 : 14,
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}>
      <AppIcon
        name={isDark ? 'sun' : 'moon'}
        size={17}
        color={isDark ? colors.accent : colors.text}
      />
      {!compact ? (
        <AppText variant="caption" color={colors.text} style={styles.toggleLabel}>
          {isDark ? 'Dark' : 'Light'}
        </AppText>
      ) : null}
    </Pressable>
  );
}

export function ThemeModeSelector() {
  const { themeMode, setThemeMode, colors, tokens } = useTheme();

  return (
    <View
      style={[
        styles.selectorRow,
        {
          backgroundColor: colors.surfaceMuted,
          borderColor: colors.border,
          borderRadius: tokens.radius.md,
          padding: tokens.spacing.xs,
        },
      ]}>
      {THEME_OPTIONS.map((option) => {
        const isActive = themeMode === option.key;
        return (
          <Pressable
            key={option.key}
            onPress={() => setThemeMode(option.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            style={({ pressed }) => [
              styles.selectorOption,
              {
                borderRadius: tokens.radius.sm,
                minHeight: tokens.layout.minTouchTarget - 4,
                backgroundColor: isActive ? colors.accent : 'transparent',
                opacity: pressed ? 0.84 : 1,
              },
            ]}>
            <AppIcon
              name={option.icon}
              size={16}
              color={isActive ? colors.onAccent : colors.textSecondary}
            />
            <AppText
              variant="caption"
              color={isActive ? colors.onAccent : colors.textSecondary}
              style={isActive ? styles.activeOptionText : styles.optionText}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  toggleButton: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  toggleLabel: {
    fontWeight: '600',
  },
  selectorRow: {
    flexDirection: 'row',
    borderWidth: 1,
    gap: 4,
  },
  selectorOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 8,
  },
  optionText: {
    fontWeight: '500',
  },
  activeOptionText: {
    fontWeight: '700',
  },
});
