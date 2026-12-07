import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, AppScreen, AppText } from '@/src/components/common';
import {
  EditProfileModal,
  ProfileHeaderCard,
  SettingsToggleListCard,
  ThemePreferencesCard,
  TrainingSetupCard,
} from '@/src/components/profile';
import {
  NOTIFICATION_ITEMS,
  PRIVACY_ITEMS,
} from '@/src/features/profile/data/profileMockData';
import { useProfile } from '@/src/features/profile/hooks/useProfile';
import { useTheme } from '@/src/hooks/useTheme';

export default function ProfileScreen() {
  const { colors, tokens } = useTheme();
  const {
    profile,
    isEditModalOpen,
    openEditModal,
    closeEditModal,
    setFitnessGoal,
    setExperienceLevel,
    setPreferredUnit,
    toggleNotification,
    togglePrivacy,
    updateProfileDetails,
    resetDemoProfile,
  } = useProfile();

  return (
    <AppScreen>
      <View style={styles.headerRow}>
        <View>
          <AppText variant="label" color={colors.accentText}>
            ATHLETE &amp; PREFERENCES • DEMO
          </AppText>
          <AppText variant="title">Profile</AppText>
        </View>

        <Pressable
          onPress={resetDemoProfile}
          accessibilityRole="button"
          accessibilityLabel="Reset profile settings to defaults"
          style={({ pressed }) => [
            styles.resetBtn,
            {
              backgroundColor: colors.surfaceElevated,
              borderColor: colors.border,
              borderRadius: tokens.radius.pill,
              minHeight: tokens.layout.minTouchTarget - 4,
              opacity: pressed ? 0.8 : 1,
            },
          ]}>
          <AppIcon name="replay" size={15} color={colors.textSecondary} />
          <AppText variant="caption" color={colors.textSecondary} style={styles.resetText}>
            Reset
          </AppText>
        </Pressable>
      </View>

      <ProfileHeaderCard profile={profile} onPressEdit={openEditModal} />

      <TrainingSetupCard
        fitnessGoal={profile.fitnessGoal}
        experienceLevel={profile.experienceLevel}
        preferredUnit={profile.preferredUnit}
        onSelectGoal={setFitnessGoal}
        onSelectExperience={setExperienceLevel}
        onSelectUnit={setPreferredUnit}
      />

      <ThemePreferencesCard />

      <SettingsToggleListCard
        title="Notifications"
        subtitle="Manage workout, timer, and hydration alerts"
        icon="bell"
        items={NOTIFICATION_ITEMS}
        values={profile.notifications}
        onToggle={toggleNotification}
      />

      <SettingsToggleListCard
        title="Privacy"
        subtitle="Control profile visibility and diagnostics"
        icon="shield"
        items={PRIVACY_ITEMS}
        values={profile.privacy}
        onToggle={togglePrivacy}
      />

      <AppText variant="caption" color={colors.textMuted} style={styles.demoFooter}>
        Preferences persist locally via AsyncStorage • FitTrack v1.0.0
      </AppText>

      <EditProfileModal
        visible={isEditModalOpen}
        profile={profile}
        onClose={closeEditModal}
        onSave={updateProfileDetails}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 14,
  },
  resetBtn: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
  },
  resetText: {
    fontWeight: '600',
  },
  demoFooter: {
    textAlign: 'center',
    marginTop: 4,
  },
});
