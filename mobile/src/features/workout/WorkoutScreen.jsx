import { useCallback } from 'react';
import { FlatList, Platform, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppScreen,
  AppText,
  FilterChipRow,
  SearchInput,
} from '@/src/components/common';
import {
  ExerciseCard,
  ExerciseLibraryItem,
  RestTimerBar,
  WorkoutSummaryHeader,
} from '@/src/components/workout';
import { MUSCLE_GROUP_FILTERS } from '@/src/features/workout/data/workoutMockData';
import { useWorkout } from '@/src/features/workout/hooks/useWorkout';
import { useTheme } from '@/src/hooks/useTheme';

export default function WorkoutScreen() {
  const { colors, tokens } = useTheme();
  const {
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
  } = useWorkout();

  const renderSessionExercise = useCallback(
    ({ item }) => (
      <ExerciseCard
        exercise={item}
        unit={unit}
        onToggleSet={toggleSetCompleted}
        onChangeSetField={updateSetField}
        onAddSet={addSet}
        onRemoveSet={removeSet}
        onRemoveExercise={removeExercise}
      />
    ),
    [unit, toggleSetCompleted, updateSetField, addSet, removeSet, removeExercise]
  );

  const renderLibraryExercise = useCallback(
    ({ item }) => (
      <ExerciseLibraryItem
        exercise={item}
        isAdded={activeExerciseIds.has(item.id)}
        onAdd={addExerciseFromLibrary}
        onRemove={removeExercise}
      />
    ),
    [activeExerciseIds, addExerciseFromLibrary, removeExercise]
  );

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <AppScreen scroll={false} keyboardAvoiding>
      <WorkoutSummaryHeader
        activeView={activeView}
        onChangeView={setActiveView}
        sessionTitle={sessionTitle}
        totalVolume={totalVolume}
        setCounts={setCounts}
        exerciseCount={activeExercises.length}
        libraryCount={filteredLibrary.length}
        unit={unit}
      />

      {activeView === 'session' ? (
        <FlatList
          data={activeExercises}
          keyExtractor={keyExtractor}
          renderItem={renderSessionExercise}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          initialNumToRender={4}
          maxToRenderPerBatch={4}
          windowSize={5}
          contentContainerStyle={[styles.listContent, { paddingBottom: tokens.spacing.xxxl }]}
          ListHeaderComponent={
            <View>
              <RestTimerBar
                presetSeconds={restPreset}
                remainingSeconds={remainingSeconds}
                isRunning={isTimerRunning}
                autoStart={autoStartTimer}
                onToggleAutoStart={setAutoStartTimer}
                onToggleRun={toggleRestTimer}
                onReset={resetRestTimer}
                onAddSeconds={adjustRestSeconds}
                onSelectPreset={selectRestPreset}
              />
              {sessionSavedMessage ? (
                <AppCard variant="accent" padding="md" style={styles.savedBanner}>
                  <AppText variant="caption" color={colors.accentText} style={styles.savedText}>
                    {sessionSavedMessage}
                  </AppText>
                </AppCard>
              ) : null}
            </View>
          }
          ListEmptyComponent={
            <AppCard style={styles.emptyCard}>
              <AppText variant="subtitle" style={styles.emptyTitle}>
                No Exercises in Session
              </AppText>
              <AppText variant="caption" style={styles.emptySubtitle}>
                Browse the exercise library to add movements to your workout.
              </AppText>
              <AppButton
                title="Browse Exercise Library"
                icon="add"
                onPress={() => setActiveView('library')}
                fullWidth
              />
            </AppCard>
          }
          ListFooterComponent={
            activeExercises.length > 0 ? (
              <View style={styles.footerActions}>
                <AppButton
                  title="Add Exercise from Library"
                  icon="add"
                  variant="secondary"
                  onPress={() => setActiveView('library')}
                  fullWidth
                />
                <View style={styles.bottomButtonsRow}>
                  <AppButton
                    title="Reset Demo"
                    icon="replay"
                    variant="secondary"
                    onPress={resetWorkoutSession}
                    style={styles.halfButton}
                  />
                  <AppButton
                    title="Complete Workout"
                    icon="doneAll"
                    onPress={finishWorkoutSession}
                    style={styles.halfButton}
                  />
                </View>
              </View>
            ) : null
          }
        />
      ) : (
        <View style={styles.libraryContainer}>
          <SearchInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search exercises or equipment..."
            accessibilityLabel="Search exercises"
            style={styles.searchInput}
          />
          <FilterChipRow
            options={MUSCLE_GROUP_FILTERS}
            selectedValue={selectedMuscleGroup}
            onSelect={setSelectedMuscleGroup}
            style={styles.filterChips}
          />
          <FlatList
            data={filteredLibrary}
            keyExtractor={keyExtractor}
            renderItem={renderLibraryExercise}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            initialNumToRender={10}
            maxToRenderPerBatch={8}
            windowSize={7}
            removeClippedSubviews={Platform.OS === 'android'}
            contentContainerStyle={[styles.listContent, { paddingBottom: tokens.spacing.xxxl }]}
            ListEmptyComponent={
              <AppCard style={styles.emptyCard}>
                <AppText variant="subtitle" style={styles.emptyTitle}>
                  No Matching Exercises
                </AppText>
                <AppText variant="caption" style={styles.emptySubtitle}>
                  Try clearing your search or selecting another muscle group.
                </AppText>
                <AppButton
                  title="Clear Filters"
                  variant="secondary"
                  onPress={() => {
                    setSearchQuery('');
                    setSelectedMuscleGroup('All');
                  }}
                />
              </AppCard>
            }
          />
        </View>
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  listContent: {
    flexGrow: 1,
  },
  libraryContainer: {
    flex: 1,
  },
  searchInput: {
    marginBottom: 10,
  },
  filterChips: {
    marginBottom: 12,
  },
  savedBanner: {
    marginBottom: 12,
  },
  savedText: {
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyCard: {
    alignItems: 'center',
    marginTop: 8,
  },
  emptyTitle: {
    marginBottom: 6,
    textAlign: 'center',
  },
  emptySubtitle: {
    marginBottom: 16,
    textAlign: 'center',
  },
  footerActions: {
    gap: 10,
    marginTop: 4,
  },
  bottomButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  halfButton: {
    flex: 1,
  },
});
