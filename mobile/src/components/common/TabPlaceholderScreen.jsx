import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/src/components/common/AppButton';
import { AppCard } from '@/src/components/common/AppCard';
import { AppIcon } from '@/src/components/common/AppIcon';
import { AppScreen } from '@/src/components/common/AppScreen';
import { AppText } from '@/src/components/common/AppText';
import { ThemeModeSelector, ThemeToggleButton } from '@/src/components/common/ThemeToggleButton';
import { TAB_ITEMS } from '@/src/constants/navigation';
import { useTheme } from '@/src/hooks/useTheme';

export function TabPlaceholderScreen({
  title,
  subtitle,
  icon,
  phaseLabel,
  plannedItems = [],
  currentRouteName,
}) {
  const router = useRouter();
  const { colors, tokens, resolvedTheme, systemTheme, themeMode } = useTheme();

  return (
    <AppScreen>
      <View style={styles.headerRow}>
        <View style={styles.brandRow}>
          <View
            style={[
              styles.brandBadge,
              {
                backgroundColor: colors.accent,
                borderRadius: tokens.radius.md,
              },
            ]}>
            <AppIcon name={icon} size={20} color={colors.onAccent} />
          </View>
          <View>
            <AppText variant="label" color={colors.accentText}>
              FITTRACK • {phaseLabel}
            </AppText>
            <AppText variant="title">{title}</AppText>
          </View>
        </View>
        <ThemeToggleButton compact />
      </View>

      <AppText variant="body" color={colors.textSecondary} style={styles.subtitle}>
        {subtitle}
      </AppText>

      <AppCard style={styles.cardSpacing}>
        <View style={styles.cardHeader}>
          <AppText variant="section">Theme System Active</AppText>
          <View
            style={[
              styles.statusPill,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accentBorder,
                borderRadius: tokens.radius.pill,
              },
            ]}>
            <AppText variant="caption" color={colors.accentText} style={styles.pillText}>
              {resolvedTheme.toUpperCase()}
            </AppText>
          </View>
        </View>
        <AppText variant="caption" style={styles.cardCopy}>
          Preference: {themeMode} • System detected: {systemTheme} • Persisted with AsyncStorage
        </AppText>
        <ThemeModeSelector />
      </AppCard>

      {plannedItems.length > 0 ? (
        <AppCard variant="elevated" style={styles.cardSpacing}>
          <AppText variant="section" style={styles.listTitle}>
            Planned for this screen
          </AppText>
          <View style={styles.list}>
            {plannedItems.map((item) => (
              <View key={item} style={styles.listItem}>
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: colors.accent, borderRadius: tokens.radius.pill },
                  ]}
                />
                <AppText variant="body" color={colors.textSecondary} style={styles.listText}>
                  {item}
                </AppText>
              </View>
            ))}
          </View>
        </AppCard>
      ) : null}

      <AppCard variant="muted">
        <AppText variant="section" style={styles.listTitle}>
          Tab Navigation Check
        </AppText>
        <View style={styles.navGrid}>
          {TAB_ITEMS.filter((tab) => tab.name !== currentRouteName).map((tab) => (
            <AppButton
              key={tab.name}
              title={tab.title}
              icon={tab.icon}
              variant="secondary"
              onPress={() => router.navigate(tab.href)}
              style={styles.navButton}
            />
          ))}
        </View>
      </AppCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  brandBadge: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subtitle: {
    marginTop: 12,
    marginBottom: 20,
  },
  cardSpacing: {
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  statusPill: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  pillText: {
    fontWeight: '700',
  },
  cardCopy: {
    marginBottom: 12,
  },
  listTitle: {
    marginBottom: 10,
  },
  list: {
    gap: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 7,
    height: 7,
  },
  listText: {
    flex: 1,
  },
  navGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  navButton: {
    flexGrow: 1,
    minWidth: '46%',
  },
});

export default TabPlaceholderScreen;
