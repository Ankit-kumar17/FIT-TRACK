import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '@/src/constants/storageKeys';
import { DEFAULT_PROFILE_DATA } from '@/src/features/profile/data/profileMockData';

function cloneDefaultProfile() {
  return {
    ...DEFAULT_PROFILE_DATA,
    user: { ...DEFAULT_PROFILE_DATA.user },
    notifications: { ...DEFAULT_PROFILE_DATA.notifications },
    privacy: { ...DEFAULT_PROFILE_DATA.privacy },
  };
}

function mergeProfileData(stored) {
  const defaults = cloneDefaultProfile();
  if (!stored || typeof stored !== 'object') {
    return defaults;
  }

  return {
    ...defaults,
    ...stored,
    user: { ...defaults.user, ...(stored.user || {}) },
    notifications: { ...defaults.notifications, ...(stored.notifications || {}) },
    privacy: { ...defaults.privacy, ...(stored.privacy || {}) },
  };
}

/**
 * Profile service abstraction.
 * Persists preferences locally via AsyncStorage until backend API integration.
 */
export async function fetchProfileSettings() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.PROFILE_SETTINGS);
    if (!raw) {
      return cloneDefaultProfile();
    }
    return mergeProfileData(JSON.parse(raw));
  } catch (error) {
    if (__DEV__) {
      console.warn('[FitTrack] Failed to load profile settings:', error);
    }
    return cloneDefaultProfile();
  }
}

export async function saveProfileSettings(profileState) {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.PROFILE_SETTINGS,
      JSON.stringify(profileState)
    );
  } catch (error) {
    if (__DEV__) {
      console.warn('[FitTrack] Failed to save profile settings:', error);
    }
  }
}

export async function resetProfileSettings() {
  const defaults = cloneDefaultProfile();
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.PROFILE_SETTINGS);
  } catch (error) {
    if (__DEV__) {
      console.warn('[FitTrack] Failed to reset profile settings:', error);
    }
  }
  return defaults;
}
