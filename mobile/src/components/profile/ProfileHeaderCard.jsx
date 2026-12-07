import { Pressable, StyleSheet, View } from 'react-native';

import { AppCard, AppIcon, AppText } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import {
  formatHeightValue,
  formatWeightValue,
  getInitials,
} from '@/src/utils/formatters';

export function ProfileHeaderCard({
  profile,
  onPressEdit,
}) {
  const { colors, tokens } = useTheme();
  const { user, heightCm, weightKg, experienceLevel, preferredUnit, fitnessGoal } = profile;
  const initials = getInitials(user.fullName);

  return (
    <AppCard variant="elevated" style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.identityRow}>
          <View
            style={[
              styles.avatarCircle,
              {
                backgroundColor: colors.accentSoft,
                borderColor: colors.accent,
                borderRadius: tokens.radius.pill,
              },
            ]}>
            <AppText variant="subtitle" color={colors.accentText} style={styles.avatarText}>
              {initials}
            </AppText>
          </View>

          <View style={styles.nameBlock}>
            <AppText variant="title" numberOfLines={1}>
              {user.fullName}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary} numberOfLines={1}>
              {user.handle} • Since {user.memberSince}
            </AppText>
          </View>
        </View>

        <Pressable
          onPress={onPressEdit}
          accessibilityRole="button"
          accessibilityLabel="Edit profile information"
          style={({ pressed }) => [
            styles.editBtn,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: tokens.radius.pill,
              minHeight: tokens.layout.minTouchTarget - 6,
              opacity: pressed ? 0.8 : 1,
            },
          ]}>
          <AppIcon name="edit" size={14} color={colors.accentText} />
          <AppText variant="caption" color={colors.text} style={styles.editText}>
            Edit
          </AppText>
        </Pressable>
      </View>

      {user.bio ? (
        <AppText variant="caption" color={colors.textSecondary} style={styles.bio}>
          {user.bio}
        </AppText>
      ) : null}

      <View
        style={[
          styles.goalPill,
          {
            backgroundColor: colors.accentSoft,
            borderColor: colors.accentBorder,
            borderRadius: tokens.radius.pill,
          },
        ]}>
        <AppIcon name="flag" size={13} color={colors.accentText} />
        <AppText variant="caption" color={colors.accentText} style={styles.goalText}>
          Goal: {fitnessGoal}
        </AppText>
      </View>

      <View
        style={[
          styles.metricsStrip,
          {
            backgroundColor: colors.surface,
            borderColor: colors.borderSubtle,
            borderRadius: tokens.radius.md,
          },
        ]}>
        <View style={styles.metricItem}>
          <AppText variant="subtitle">
            {formatHeightValue(heightCm, preferredUnit)}
          </AppText>
          <AppText variant="caption" color={colors.textMuted}>
            Height
          </AppText>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.metricItem}>
          <AppText variant="subtitle">
            {formatWeightValue(weightKg, preferredUnit)}
          </AppText>
          <AppText variant="caption" color={colors.textMuted}>
            Weight
          </AppText>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.metricItem}>
          <AppText variant="subtitle" numberOfLines={1}>
            {experienceLevel}
          </AppText>
          <AppText variant="caption" color={colors.textMuted}>
            Experience
          </AppText>
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 18,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 10,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontWeight: '700',
  },
  nameBlock: {
    flex: 1,
    gap: 2,
  },
  editBtn: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
  },
  editText: {
    fontWeight: '600',
  },
  bio: {
    marginBottom: 10,
  },
  goalPill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 14,
  },
  goalText: {
    fontWeight: '700',
  },
  metricsStrip: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  divider: {
    width: 1,
    height: 28,
  },
});

export default ProfileHeaderCard;
