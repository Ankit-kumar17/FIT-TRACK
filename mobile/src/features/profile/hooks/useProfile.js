import { useCallback, useEffect, useState } from 'react';

import { DEFAULT_PROFILE_DATA } from '@/src/features/profile/data/profileMockData';
import {
  fetchProfileSettings,
  resetProfileSettings,
  saveProfileSettings,
} from '@/src/services/profileService';

export function useProfile() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE_DATA);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function hydrateProfile() {
      const loaded = await fetchProfileSettings();
      if (isMounted) {
        setProfile(loaded);
        setIsLoaded(true);
      }
    }

    hydrateProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const updateAndPersist = useCallback((updater) => {
    setProfile((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveProfileSettings(next);
      return next;
    });
  }, []);

  const setFitnessGoal = useCallback(
    (fitnessGoal) => {
      updateAndPersist((prev) => ({ ...prev, fitnessGoal }));
    },
    [updateAndPersist]
  );

  const setExperienceLevel = useCallback(
    (experienceLevel) => {
      updateAndPersist((prev) => ({ ...prev, experienceLevel }));
    },
    [updateAndPersist]
  );

  const setPreferredUnit = useCallback(
    (preferredUnit) => {
      updateAndPersist((prev) => ({ ...prev, preferredUnit }));
    },
    [updateAndPersist]
  );

  const toggleNotification = useCallback(
    (key) => {
      updateAndPersist((prev) => ({
        ...prev,
        notifications: {
          ...prev.notifications,
          [key]: !prev.notifications[key],
        },
      }));
    },
    [updateAndPersist]
  );

  const togglePrivacy = useCallback(
    (key) => {
      updateAndPersist((prev) => ({
        ...prev,
        privacy: {
          ...prev.privacy,
          [key]: !prev.privacy[key],
        },
      }));
    },
    [updateAndPersist]
  );

  const updateProfileDetails = useCallback(
    ({ fullName, handle, bio, heightCm, weightKg }) => {
      const cleanName = String(fullName ?? '').trim();
      const parsedHeight = Number.parseFloat(String(heightCm ?? '').trim());
      const parsedWeight = Number.parseFloat(String(weightKg ?? '').trim());

      if (!cleanName) {
        return { ok: false, error: 'Please enter your name.' };
      }
      if (!Number.isFinite(parsedHeight) || parsedHeight < 100 || parsedHeight > 250) {
        return { ok: false, error: 'Enter a valid height between 100 and 250 cm.' };
      }
      if (!Number.isFinite(parsedWeight) || parsedWeight < 25 || parsedWeight > 300) {
        return { ok: false, error: 'Enter a valid weight between 25 and 300 kg.' };
      }

      const rawHandle = String(handle ?? '').trim();
      const normalizedHandle = rawHandle
        ? rawHandle.startsWith('@')
          ? rawHandle
          : `@${rawHandle}`
        : '@athlete';

      updateAndPersist((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          fullName: cleanName,
          handle: normalizedHandle,
          bio: String(bio ?? '').trim(),
        },
        heightCm: Math.round(parsedHeight),
        weightKg: Math.round(parsedWeight * 10) / 10,
      }));

      setIsEditModalOpen(false);
      return { ok: true };
    },
    [updateAndPersist]
  );

  const resetDemoProfile = useCallback(async () => {
    const defaults = await resetProfileSettings();
    setProfile(defaults);
  }, []);

  return {
    profile,
    isLoaded,
    isEditModalOpen,
    openEditModal: () => setIsEditModalOpen(true),
    closeEditModal: () => setIsEditModalOpen(false),
    setFitnessGoal,
    setExperienceLevel,
    setPreferredUnit,
    toggleNotification,
    togglePrivacy,
    updateProfileDetails,
    resetDemoProfile,
  };
}
