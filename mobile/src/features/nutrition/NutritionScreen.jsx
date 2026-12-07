import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, AppScreen, AppText, SectionHeader } from '@/src/components/common';
import {
  CalorieMacroSummaryCard,
  FoodLoggerModal,
  MealSectionCard,
  WaterTrackerCard,
} from '@/src/components/nutrition';
import { useNutrition } from '@/src/features/nutrition/hooks/useNutrition';
import { useTheme } from '@/src/hooks/useTheme';

export default function NutritionScreen() {
  const { colors, tokens } = useTheme();
  const {
    goals,
    meals,
    mealSections,
    mealTotalsByKey,
    dailyTotals,
    waterMl,
    adjustWaterMl,
    isLogModalOpen,
    targetMeal,
    setTargetMeal,
    openLogModal,
    closeLogModal,
    foodSearchQuery,
    setFoodSearchQuery,
    filteredCatalog,
    addFoodToMeal,
    removeFoodFromMeal,
    resetDemoNutrition,
  } = useNutrition();

  return (
    <AppScreen>
      <View style={styles.headerRow}>
        <View>
          <AppText variant="label" color={colors.accentText}>
            NUTRITION TRACKER • DEMO
          </AppText>
          <AppText variant="title">Nutrition</AppText>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={resetDemoNutrition}
            accessibilityRole="button"
            accessibilityLabel="Reset demo nutrition log"
            style={({ pressed }) => [
              styles.resetButton,
              {
                backgroundColor: colors.surfaceElevated,
                borderColor: colors.border,
                borderRadius: tokens.radius.pill,
                minHeight: tokens.layout.minTouchTarget - 4,
                opacity: pressed ? 0.78 : 1,
              },
            ]}>
            <AppIcon name="replay" size={15} color={colors.textSecondary} />
          </Pressable>

          <Pressable
            onPress={() => openLogModal('breakfast')}
            accessibilityRole="button"
            accessibilityLabel="Log food"
            style={({ pressed }) => [
              styles.logButton,
              {
                backgroundColor: colors.accent,
                borderRadius: tokens.radius.pill,
                minHeight: tokens.layout.minTouchTarget - 4,
                opacity: pressed ? 0.84 : 1,
              },
            ]}>
            <AppIcon name="add" size={16} color={colors.onAccent} />
            <AppText variant="caption" color={colors.onAccent} style={styles.logButtonText}>
              Log Food
            </AppText>
          </Pressable>
        </View>
      </View>

      <CalorieMacroSummaryCard dailyTotals={dailyTotals} goals={goals} />

      <WaterTrackerCard
        waterMl={waterMl}
        waterGoalMl={goals.waterMl}
        stepMl={goals.waterStepMl}
        onAdjustWater={adjustWaterMl}
      />

      <SectionHeader
        title="Daily Meals"
        subtitle="Tap Log to add foods from catalog or custom entry"
      />

      {mealSections.map((section) => (
        <MealSectionCard
          key={section.key}
          section={section}
          entries={meals[section.key] || []}
          totals={mealTotalsByKey[section.key]}
          onPressAdd={openLogModal}
          onRemoveEntry={removeFoodFromMeal}
        />
      ))}

      <AppText variant="caption" color={colors.textMuted} style={styles.demoFooter}>
        Sample demo nutrition data • Changes stay local until backend sync
      </AppText>

      <FoodLoggerModal
        visible={isLogModalOpen}
        onClose={closeLogModal}
        mealSections={mealSections}
        targetMeal={targetMeal}
        onChangeTargetMeal={setTargetMeal}
        searchQuery={foodSearchQuery}
        onChangeSearchQuery={setFoodSearchQuery}
        catalogItems={filteredCatalog}
        onAddFood={addFoodToMeal}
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  resetButton: {
    borderWidth: 1,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 14,
  },
  logButtonText: {
    fontWeight: '700',
  },
  demoFooter: {
    textAlign: 'center',
    marginTop: 6,
  },
});
