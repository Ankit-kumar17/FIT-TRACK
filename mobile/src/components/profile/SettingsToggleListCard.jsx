import { Platform, StyleSheet, Switch, View } from 'react-native';

import { AppCard, AppIcon, AppText, SectionHeader } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';

export function SettingsToggleListCard({
  title,
  subtitle,
  icon,
  items = [],
  values = {},
  onToggle,
}) {
  const { colors, tokens } = useTheme();

  return (
    <View style={styles.section}>
      <SectionHeader title={title} subtitle={subtitle} />

      <AppCard style={styles.card}>
        {items.map((item, index) => {
          const isEnabled = Boolean(values[item.key]);
          return (
            <View
              key={item.key}
              style={[
                styles.row,
                index < items.length - 1 && {
                  borderBottomWidth: StyleSheet.hairlineWidth,
                  borderBottomColor: colors.borderSubtle,
                  paddingBottom: 12,
                },
              ]}>
              <View style={styles.leftGroup}>
                <View
                  style={[
                    styles.iconWrap,
                    {
                      backgroundColor: colors.surfaceElevated,
                      borderRadius: tokens.radius.sm,
                    },
                  ]}>
                  <AppIcon
                    name={icon}
                    size={16}
                    color={isEnabled ? colors.accentText : colors.textMuted}
                  />
                </View>

                <View style={styles.textBlock}>
                  <AppText variant="bodyMedium">{item.title}</AppText>
                  <AppText variant="caption" color={colors.textMuted}>
                    {item.description}
                  </AppText>
                </View>
              </View>

              <Switch
                value={isEnabled}
                onValueChange={() => onToggle(item.key)}
                accessibilityLabel={item.title}
                trackColor={{
                  false: colors.surfaceElevated,
                  true: colors.accent,
                }}
                thumbColor={
                  Platform.OS === 'android'
                    ? isEnabled
                      ? colors.onAccent
                      : colors.textSecondary
                    : '#FFFFFF'
                }
                ios_backgroundColor={colors.surfaceElevated}
              />
            </View>
          );
        })}
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 18,
  },
  card: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconWrap: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
});

export default SettingsToggleListCard;
