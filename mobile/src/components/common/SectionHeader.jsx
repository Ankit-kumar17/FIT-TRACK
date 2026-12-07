import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/src/components/common/AppIcon';
import { AppText } from '@/src/components/common/AppText';
import { useTheme } from '@/src/hooks/useTheme';

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  rightElement,
  style,
}) {
  const { colors, tokens } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <View style={styles.titleBlock}>
        <AppText variant="subtitle">{title}</AppText>
        {subtitle ? (
          <AppText variant="caption" style={styles.subtitle}>
            {subtitle}
          </AppText>
        ) : null}
      </View>

      {rightElement ? (
        rightElement
      ) : actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          hitSlop={8}
          style={({ pressed }) => [
            styles.actionButton,
            {
              minHeight: tokens.layout.minTouchTarget - 8,
              opacity: pressed ? 0.7 : 1,
            },
          ]}>
          <AppText variant="caption" color={colors.accentText} style={styles.actionText}>
            {actionLabel}
          </AppText>
          <AppIcon name="chevronRight" size={14} color={colors.accentText} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 10,
  },
  titleBlock: {
    flex: 1,
  },
  subtitle: {
    marginTop: 2,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 4,
  },
  actionText: {
    fontWeight: '600',
  },
});

export default SectionHeader;
