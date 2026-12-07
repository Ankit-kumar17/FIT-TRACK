import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, AppText, ThemeToggleButton } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatDashboardDate, getTimeGreeting } from '@/src/utils/formatters';

export function DashboardHeader({
  user,
  isDemoData = true,
  onPressProfile,
}) {
  const { colors, tokens } = useTheme();
  const greeting = getTimeGreeting();
  const currentDate = formatDashboardDate();

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.brandGroup}>
          <View
            style={[
              styles.logoBadge,
              {
                backgroundColor: colors.accent,
                borderRadius: tokens.radius.sm,
              },
            ]}>
            <AppIcon name="bolt" size={16} color={colors.onAccent} />
          </View>
          <AppText variant="section" style={styles.brandName}>
            FitTrack
          </AppText>
          {isDemoData ? (
            <View
              style={[
                styles.demoBadge,
                {
                  backgroundColor: colors.surfaceElevated,
                  borderColor: colors.border,
                  borderRadius: tokens.radius.pill,
                },
              ]}>
              <AppText variant="caption" color={colors.textSecondary} style={styles.demoText}>
                DEMO
              </AppText>
            </View>
          ) : null}
        </View>

        <View style={styles.actionsRow}>
          <ThemeToggleButton compact />
          <Pressable
            onPress={onPressProfile}
            accessibilityRole="button"
            accessibilityLabel="Open Profile"
            style={({ pressed }) => [
              styles.avatarButton,
              {
                backgroundColor: colors.surfaceElevated,
                borderColor: colors.accentBorder,
                borderRadius: tokens.radius.pill,
                minWidth: tokens.layout.minTouchTarget,
                minHeight: tokens.layout.minTouchTarget,
                opacity: pressed ? 0.8 : 1,
              },
            ]}>
            <AppText variant="caption" color={colors.accentText} style={styles.avatarText}>
              {user?.initials || 'FT'}
            </AppText>
          </Pressable>
        </View>
      </View>

      <View style={styles.greetingBlock}>
        <AppText variant="title">
          {greeting}, {user?.firstName || 'Athlete'}
        </AppText>
        <View style={styles.dateRow}>
          <AppIcon name="calendar" size={14} color={colors.textSecondary} />
          <AppText variant="caption">{currentDate}</AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBadge: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  demoBadge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  demoText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatarButton: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  avatarText: {
    fontWeight: '700',
  },
  greetingBlock: {
    gap: 4,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

export default DashboardHeader;
