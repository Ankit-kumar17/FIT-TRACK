import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard } from '@/src/components/common/AppCard';
import { AppIcon } from '@/src/components/common/AppIcon';
import { AppText } from '@/src/components/common/AppText';
import { useTheme } from '@/src/hooks/useTheme';

export function StatTile({
  label,
  value,
  subvalue,
  badge,
  icon,
  iconColor,
  onPress,
  style,
}) {
  const { colors, tokens } = useTheme();
  const resolvedIconColor = iconColor ?? colors.accentText;

  const content = (
    <AppCard padding="md" style={[styles.card, style]}>
      <View style={styles.topRow}>
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: colors.surfaceElevated,
              borderRadius: tokens.radius.sm,
            },
          ]}>
          <AppIcon name={icon || 'bolt'} size={16} color={resolvedIconColor} />
        </View>
        {badge ? (
          <View
            style={[
              styles.badge,
              {
                backgroundColor: colors.accentSoft,
                borderRadius: tokens.radius.pill,
              },
            ]}>
            <AppText variant="caption" color={colors.accentText} style={styles.badgeText}>
              {badge}
            </AppText>
          </View>
        ) : null}
      </View>

      <AppText variant="metric" style={styles.value} numberOfLines={1}>
        {value}
      </AppText>
      <AppText variant="caption" numberOfLines={1}>
        {label}
      </AppText>
      {subvalue ? (
        <AppText variant="caption" color={colors.textMuted} style={styles.subvalue} numberOfLines={1}>
          {subvalue}
        </AppText>
      ) : null}
    </AppCard>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        style={({ pressed }) => [styles.pressable, { opacity: pressed ? 0.85 : 1 }, style]}>
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  card: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  iconWrap: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  value: {
    marginBottom: 2,
  },
  subvalue: {
    marginTop: 4,
    fontSize: 12,
  },
});

export default StatTile;
