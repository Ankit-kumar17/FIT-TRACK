import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  EXERCISE_LIBRARY,
  INITIAL_WORKOUT_SESSION,
} from '@/src/features/workout/data/workoutMockData';
import {
  calculateSessionVolume,
  countSessionSets,
} from '@/src/features/workout/utils/workoutCalculations';
import {
  fetchExerciseLibrary,
  fetchInitialWorkoutSession,
} from '@/src/services/workoutService';

const DEFAULT_REST_SECONDS = 90;

function sanitizeDecimalInput(text) {
  const cleaned = String(text ?? '').replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  if (parts.length <= 1) return cleaned;
  return `${parts[0]}.${parts.slice(1).join('')}`;
}

function sanitizeIntegerInput(text) {
  return String(text ?? '').replace(/[^0-9]/g, '');
}

export function useWorkout() {
  const [activeView, setActiveView] = useState('session');
  const [library, setLibrary] = useState(EXERCISE_LIBRARY);
  const [sessionTitle, setSessionTitle] = useState(INITIAL_WORKOUT_SESSION.sessionTitle);
  const [unit] = useState(INITIAL_WORKOUT_SESSION.unit);
  const [activeExercises, setActiveExercises] = useState(INITIAL_WORKOUT_SESSION.exercises);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState('All');

  const [restPreset, setRestPresetState] = useState(DEFAULT_REST_SECONDS);
  const [remainingSeconds, setRemainingSeconds] = useState(DEFAULT_REST_SECONDS);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [autoStartTimer, setAutoStartTimer] = useState(true);
  const [sessionSavedMessage, setSessionSavedMessage] = useState('');

  const setCounterRef = useRef(100);

  useEffect(() => {
    let isMounted = true;

    async function hydrateWorkout() {
      try {
        const [fetchedLibrary, fetchedSession] = await Promise.all([
          fetchExerciseLibrary(),
          fetchInitialWorkoutSession(),
        ]);
        if (!isMounted) return;
        setLibrary(fetchedLibrary);
        setSessionTitle(fetchedSession.sessionTitle);
        setActiveExercises(fetchedSession.exercises);
      } catch (error) {
        if (__DEV__) {
          console.warn('[FitTrack] Failed to load workout data:', error);
        }
      }
    }

    hydrateWorkout();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isTimerRunning) return undefined;

    const intervalId = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isTimerRunning]);

  const startRestTimer = useCallback(
    (seconds = restPreset) => {
      setRemainingSeconds(seconds);
      setIsTimerRunning(true);
    },
    [restPreset]
  );

  const toggleRestTimer = useCallback(() => {
    setIsTimerRunning((prev) => {
      if (!prev && remainingSeconds === 0) {
        setRemainingSeconds(restPreset);
      }
      return !prev;
    });
  }, [remainingSeconds, restPreset]);

  const resetRestTimer = useCallback(() => {
    setIsTimerRunning(false);
    setRemainingSeconds(restPreset);
  }, [restPreset]);

  const adjustRestSeconds = useCallback((delta) => {
    setRemainingSeconds((prev) => Math.max(0, Math.min(600, prev + delta)));
  }, []);

  const selectRestPreset = useCallback((seconds) => {
    setRestPresetState(seconds);
    setRemainingSeconds(seconds);
    setIsTimerRunning(false);
  }, []);

  const toggleSetCompleted = useCallback(
    (exerciseId, setId) => {
      let didComplete = false;
      setSessionSavedMessage('');

      setActiveExercises((prev) =>
        prev.map((exercise) => {
          if (exercise.id !== exerciseId) return exercise;
          return {
            ...exercise,
            sets: exercise.sets.map((set) => {
              if (set.id !== setId) return set;
              didComplete = !set.completed;
              return { ...set, completed: !set.completed };
            }),
          };
        })
      );

      if (didComplete && autoStartTimer) {
        startRestTimer(restPreset);
      }
    },
    [autoStartTimer, restPreset, startRestTimer]
  );

  const updateSetField = useCallback((exerciseId, setId, field, value) => {
    const sanitized =
      field === 'weight' ? sanitizeDecimalInput(value) : sanitizeIntegerInput(value);
    setSessionSavedMessage('');

    setActiveExercises((prev) =>
      prev.map((exercise) => {
        if (exercise.id !== exerciseId) return exercise;
        return {
          ...exercise,
          sets: exercise.sets.map((set) =>
            set.id === setId ? { ...set, [field]: sanitized } : set
          ),
        };
      })
    );
  }, []);

  const addSet = useCallback((exerciseId) => {
    setSessionSavedMessage('');
    setActiveExercises((prev) =>
      prev.map((exercise) => {
        if (exercise.id !== exerciseId) return exercise;
        const lastSet = exercise.sets[exercise.sets.length - 1];
        setCounterRef.current += 1;
        const newSet = {
          id: `${exercise.id}-set-${setCounterRef.current}`,
          weight: lastSet ? lastSet.weight : '20',
          reps: lastSet ? lastSet.reps : '10',
          previous: lastSet ? lastSet.previous : '—',
          completed: false,
        };
        return {
          ...exercise,
          sets: [...exercise.sets, newSet],
        };
      })
    );
  }, []);

  const removeSet = useCallback((exerciseId, setId) => {
    setSessionSavedMessage('');
    setActiveExercises((prev) =>
      prev.map((exercise) => {
        if (exercise.id !== exerciseId || exercise.sets.length <= 1) {
          return exercise;
        }
        return {
          ...exercise,
          sets: exercise.sets.filter((set) => set.id !== setId),
        };
      })
    );
  }, []);

  const addExerciseFromLibrary = useCallback((exerciseItem) => {
    setSessionSavedMessage('');
    setActiveExercises((prev) => {
      if (prev.some((item) => item.id === exerciseItem.id)) {
        return prev;
      }
      const sets = (exerciseItem.defaultSets || []).map((preset, index) => {
        setCounterRef.current += 1;
        return {
          id: `${exerciseItem.id}-set-${index + 1}-${setCounterRef.current}`,
          weight: preset.weight,
          reps: preset.reps,
          previous: preset.previous || '—',
          completed: false,
        };
      });

      return [
        ...prev,
        {
          ...exerciseItem,
          sets:
            sets.length > 0
              ? sets
              : [
                  {
                    id: `${exerciseItem.id}-set-1`,
                    weight: '20',
                    reps: '10',
                    previous: '—',
                    completed: false,
                  },
                ],
        },
      ];
    });
  }, []);

  const removeExercise = useCallback((exerciseId) => {
    setSessionSavedMessage('');
    setActiveExercises((prev) => prev.filter((item) => item.id !== exerciseId));
  }, []);

  const finishWorkoutSession = useCallback(() => {
    const counts = countSessionSets(activeExercises);
    const volume = calculateSessionVolume(activeExercises);
    setSessionSavedMessage(
      `Session logged locally: ${counts.completed} sets • ${Math.round(volume).toLocaleString('en-US')} ${unit} volume (demo)`
    );
    setIsTimerRunning(false);
  }, [activeExercises, unit]);

  const resetWorkoutSession = useCallback(async () => {
    const freshSession = await fetchInitialWorkoutSession();
    setSessionTitle(freshSession.sessionTitle);
    setActiveExercises(freshSession.exercises);
    setSessionSavedMessage('');
    setIsTimerRunning(false);
    setRemainingSeconds(restPreset);
  }, [restPreset]);

  const filteredLibrary = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return library.filter((exercise) => {
      const matchesGroup =
        selectedMuscleGroup === 'All' || exercise.muscleGroup === selectedMuscleGroup;
      if (!matchesGroup) return false;
      if (!query) return true;

      return (
        exercise.name.toLowerCase().includes(query) ||
        exercise.muscleGroup.toLowerCase().includes(query) ||
        exercise.equipment.toLowerCase().includes(query)
      );
    });
  }, [library, searchQuery, selectedMuscleGroup]);

  const activeExerciseIds = useMemo(
    () => new Set(activeExercises.map((exercise) => exercise.id)),
    [activeExercises]
  );

  const totalVolume = useMemo(
    () => calculateSessionVolume(activeExercises),
    [activeExercises]
  );

  const setCounts = useMemo(
    () => countSessionSets(activeExercises),
    [activeExercises]
  );

  return {
    activeView,
    setActiveView,
    sessionTitle,
    unit,
    activeExercises,
    activeExerciseIds,
    totalVolume,
    setCounts,
    searchQuery,
    setSearchQuery,
    selectedMuscleGroup,
    setSelectedMuscleGroup,
    filteredLibrary,
    restPreset,
    remainingSeconds,
    isTimerRunning,
    autoStartTimer,
    setAutoStartTimer,
    sessionSavedMessage,
    toggleSetCompleted,
    updateSetField,
    addSet,
    removeSet,
    addExerciseFromLibrary,
    removeExercise,
    finishWorkoutSession,
    resetWorkoutSession,
    toggleRestTimer,
    resetRestTimer,
    adjustRestSeconds,
    selectRestPreset,
  };
}
