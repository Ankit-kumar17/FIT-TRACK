import { StyleSheet, View } from 'react-native';

import {
  AppCard,
  AppText,
  SectionHeader,
  ThemeModeSelector,
} from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';

export function ThemePreferencesCard() {
  const { resolvedTheme, systemTheme, themeMode, colors } = useTheme();

  return (
    <View style={styles.section}>
      <SectionHeader
        title="Appearance"
        subtitle={`Active: ${resolvedTheme} mode • System: ${systemTheme}`}
      />

      <AppCard>
        <AppText variant="caption" color={colors.textSecondary} style={styles.copy}>
          Choose your preferred appearance ({themeMode} selected, persisted locally).
        </AppText>
        <ThemeModeSelector />
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 18,
  },
  copy: {
    marginBottom: 12,
  },
});

export default ThemePreferencesCard;
