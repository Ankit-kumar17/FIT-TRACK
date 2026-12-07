import { useCallback, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  AppButton,
  AppCard,
  AppIcon,
  AppText,
  FilterChipRow,
  SearchInput,
} from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';
import { formatNumber } from '@/src/utils/formatters';

const LOG_MODES = [
  { key: 'catalog', label: 'Food Catalog' },
  { key: 'custom', label: 'Custom Food' },
];

const INITIAL_CUSTOM_FORM = {
  name: '',
  serving: '1 serving',
  calories: '',
  protein: '',
  carbs: '',
  fat: '',
};

function sanitizeInt(text) {
  return String(text ?? '').replace(/[^0-9]/g, '');
}

export function FoodLoggerModal({
  visible,
  onClose,
  mealSections,
  targetMeal,
  onChangeTargetMeal,
  searchQuery,
  onChangeSearchQuery,
  catalogItems,
  onAddFood,
}) {
  const { colors, tokens } = useTheme();
  const [mode, setMode] = useState('catalog');
  const [customForm, setCustomForm] = useState(INITIAL_CUSTOM_FORM);
  const [formError, setFormError] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const mealOptions = mealSections.map((section) => ({
    key: section.key,
    label: section.label,
  }));

  const targetMealLabel =
    mealSections.find((s) => s.key === targetMeal)?.label || 'Meal';

  const handleQuickAdd = useCallback(
    (item) => {
      onAddFood(targetMeal, item);
      setFeedbackMessage(`Added "${item.name}" to ${targetMealLabel}`);
    },
    [onAddFood, targetMeal, targetMealLabel]
  );

  const handleCustomSubmit = () => {
    const trimmedName = customForm.name.trim();
    const caloriesVal = Number.parseInt(customForm.calories, 10);

    if (!trimmedName) {
      setFormError('Please enter a food name.');
      return;
    }
    if (!Number.isFinite(caloriesVal) || caloriesVal <= 0) {
      setFormError('Please enter calories greater than 0.');
      return;
    }

    onAddFood(targetMeal, {
      name: trimmedName,
      serving: customForm.serving.trim() || '1 serving',
      calories: caloriesVal,
      protein: Number.parseInt(customForm.protein || '0', 10) || 0,
      carbs: Number.parseInt(customForm.carbs || '0', 10) || 0,
      fat: Number.parseInt(customForm.fat || '0', 10) || 0,
    });

    setFormError('');
    setFeedbackMessage(`Added "${trimmedName}" to ${targetMealLabel}`);
    setCustomForm(INITIAL_CUSTOM_FORM);
  };

  const renderCatalogItem = useCallback(
    ({ item }) => (
      <AppCard padding="md" style={styles.catalogCard}>
        <View style={styles.catalogRow}>
          <View style={styles.catalogInfo}>
            <AppText variant="bodyMedium" numberOfLines={1}>
              {item.name}
            </AppText>
            <AppText variant="caption" color={colors.textMuted} numberOfLines={1}>
              {item.serving}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary}>
              {formatNumber(item.calories)} kcal • P {item.protein}g • C {item.carbs}g • F {item.fat}g
            </AppText>
          </View>

          <Pressable
            onPress={() => handleQuickAdd(item)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${item.name} to ${targetMealLabel}`}
            style={({ pressed }) => [
              styles.quickAddBtn,
              {
                backgroundColor: colors.accent,
                borderRadius: tokens.radius.md,
                minHeight: tokens.layout.minTouchTarget - 4,
                opacity: pressed ? 0.82 : 1,
              },
            ]}>
            <AppIcon name="add" size={16} color={colors.onAccent} />
            <AppText variant="caption" color={colors.onAccent} style={styles.quickAddText}>
              Add
            </AppText>
          </Pressable>
        </View>
      </AppCard>
    ),
    [colors, tokens, handleQuickAdd, targetMealLabel]
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView
        edges={['top', 'bottom', 'left', 'right']}
        style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={[styles.container, { paddingHorizontal: tokens.layout.screenPadding }]}>
            <View style={styles.modalHeader}>
              <View>
                <AppText variant="label" color={colors.accentText}>
                  FOOD LOGGING
                </AppText>
                <AppText variant="title">Add to {targetMealLabel}</AppText>
              </View>

              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close food logger"
                style={({ pressed }) => [
                  styles.closeBtn,
                  {
                    backgroundColor: colors.surfaceElevated,
                    borderColor: colors.border,
                    borderRadius: tokens.radius.pill,
                    minWidth: tokens.layout.minTouchTarget,
                    minHeight: tokens.layout.minTouchTarget,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}>
                <AppIcon name="close" size={18} color={colors.text} />
              </Pressable>
            </View>

            <FilterChipRow
              options={mealOptions}
              selectedValue={targetMeal}
              onSelect={(meal) => {
                onChangeTargetMeal(meal);
                setFeedbackMessage('');
              }}
              style={styles.mealChips}
            />

            <View
              style={[
                styles.modeRow,
                {
                  backgroundColor: colors.surfaceMuted,
                  borderColor: colors.border,
                  borderRadius: tokens.radius.md,
                },
              ]}>
              {LOG_MODES.map((tab) => {
                const isActive = mode === tab.key;
                return (
                  <Pressable
                    key={tab.key}
                    onPress={() => {
                      setMode(tab.key);
                      setFormError('');
                    }}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}
                    style={({ pressed }) => [
                      styles.modeBtn,
                      {
                        backgroundColor: isActive ? colors.accent : 'transparent',
                        borderRadius: tokens.radius.sm,
                        minHeight: tokens.layout.minTouchTarget - 6,
                        opacity: pressed ? 0.84 : 1,
                      },
                    ]}>
                    <AppText
                      variant="caption"
                      color={isActive ? colors.onAccent : colors.textSecondary}
                      style={isActive ? styles.modeActiveText : styles.modeText}>
                      {tab.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>

            {feedbackMessage ? (
              <AppCard variant="accent" padding="sm" style={styles.feedbackCard}>
                <AppText variant="caption" color={colors.accentText} style={styles.feedbackText}>
                  {feedbackMessage}
                </AppText>
              </AppCard>
            ) : null}

            {mode === 'catalog' ? (
              <View style={styles.flex}>
                <SearchInput
                  value={searchQuery}
                  onChangeText={onChangeSearchQuery}
                  placeholder="Search foods (e.g., chicken, oats, yogurt)..."
                  accessibilityLabel="Search food catalog"
                  style={styles.searchInput}
                />
                <FlatList
                  data={catalogItems}
                  keyExtractor={(item) => item.id}
                  renderItem={renderCatalogItem}
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="handled"
                  keyboardDismissMode="on-drag"
                  initialNumToRender={10}
                  maxToRenderPerBatch={8}
                  windowSize={6}
                  contentContainerStyle={styles.listContent}
                  ListEmptyComponent={
                    <AppCard style={styles.emptyCard}>
                      <AppText variant="bodyMedium">No matching foods found</AppText>
                      <AppText variant="caption" style={styles.emptySub}>
                        Switch to Custom Food to log any meal manually.
                      </AppText>
                      <AppButton
                        title="Create Custom Food"
                        variant="secondary"
                        onPress={() => setMode('custom')}
                      />
                    </AppCard>
                  }
                />
              </View>
            ) : (
              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.formScroll}>
                <AppCard style={styles.formCard}>
                  <View style={styles.fieldGroup}>
                    <AppText variant="caption" color={colors.textSecondary}>
                      Food Name *
                    </AppText>
                    <TextInput
                      value={customForm.name}
                      onChangeText={(text) => {
                        setFormError('');
                        setCustomForm((prev) => ({ ...prev, name: text }));
                      }}
                      placeholder="e.g., Turkey Sandwich"
                      placeholderTextColor={colors.textMuted}
                      style={[
                        styles.input,
                        tokens.typography.body,
                        {
                          backgroundColor: colors.surfaceMuted,
                          borderColor: colors.border,
                          borderRadius: tokens.radius.md,
                          color: colors.text,
                        },
                      ]}
                    />
                  </View>

                  <View style={styles.fieldGroup}>
                    <AppText variant="caption" color={colors.textSecondary}>
                      Serving Size
                    </AppText>
                    <TextInput
                      value={customForm.serving}
                      onChangeText={(text) =>
                        setCustomForm((prev) => ({ ...prev, serving: text }))
                      }
                      placeholder="e.g., 1 bowl / 150g"
                      placeholderTextColor={colors.textMuted}
                      style={[
                        styles.input,
                        tokens.typography.body,
                        {
                          backgroundColor: colors.surfaceMuted,
                          borderColor: colors.border,
                          borderRadius: tokens.radius.md,
                          color: colors.text,
                        },
                      ]}
                    />
                  </View>

                  <View style={styles.macroInputsRow}>
                    <View style={styles.macroField}>
                      <AppText variant="caption" color={colors.textSecondary}>
                        Calories *
                      </AppText>
                      <TextInput
                        value={customForm.calories}
                        onChangeText={(text) => {
                          setFormError('');
                          setCustomForm((prev) => ({ ...prev, calories: sanitizeInt(text) }));
                        }}
                        keyboardType="number-pad"
                        placeholder="320"
                        placeholderTextColor={colors.textMuted}
                        style={[
                          styles.input,
                          tokens.typography.body,
                          {
                            backgroundColor: colors.surfaceMuted,
                            borderColor: colors.border,
                            borderRadius: tokens.radius.md,
                            color: colors.text,
                          },
                        ]}
                      />
                    </View>

                    <View style={styles.macroField}>
                      <AppText variant="caption" color={colors.textSecondary}>
                        Protein (g)
                      </AppText>
                      <TextInput
                        value={customForm.protein}
                        onChangeText={(text) =>
                          setCustomForm((prev) => ({ ...prev, protein: sanitizeInt(text) }))
                        }
                        keyboardType="number-pad"
                        placeholder="24"
                        placeholderTextColor={colors.textMuted}
                        style={[
                          styles.input,
                          tokens.typography.body,
                          {
                            backgroundColor: colors.surfaceMuted,
                            borderColor: colors.border,
                            borderRadius: tokens.radius.md,
                            color: colors.text,
                          },
                        ]}
                      />
                    </View>
                  </View>

                  <View style={styles.macroInputsRow}>
                    <View style={styles.macroField}>
                      <AppText variant="caption" color={colors.textSecondary}>
                        Carbs (g)
                      </AppText>
                      <TextInput
                        value={customForm.carbs}
                        onChangeText={(text) =>
                          setCustomForm((prev) => ({ ...prev, carbs: sanitizeInt(text) }))
                        }
                        keyboardType="number-pad"
                        placeholder="35"
                        placeholderTextColor={colors.textMuted}
                        style={[
                          styles.input,
                          tokens.typography.body,
                          {
                            backgroundColor: colors.surfaceMuted,
                            borderColor: colors.border,
                            borderRadius: tokens.radius.md,
                            color: colors.text,
                          },
                        ]}
                      />
                    </View>

                    <View style={styles.macroField}>
                      <AppText variant="caption" color={colors.textSecondary}>
                        Fat (g)
                      </AppText>
                      <TextInput
                        value={customForm.fat}
                        onChangeText={(text) =>
                          setCustomForm((prev) => ({ ...prev, fat: sanitizeInt(text) }))
                        }
                        keyboardType="number-pad"
                        placeholder="9"
                        placeholderTextColor={colors.textMuted}
                        style={[
                          styles.input,
                          tokens.typography.body,
                          {
                            backgroundColor: colors.surfaceMuted,
                            borderColor: colors.border,
                            borderRadius: tokens.radius.md,
                            color: colors.text,
                          },
                        ]}
                      />
                    </View>
                  </View>

                  {formError ? (
                    <AppText variant="caption" color={colors.danger}>
                      {formError}
                    </AppText>
                  ) : null}

                  <AppButton
                    title={`Add to ${targetMealLabel}`}
                    icon="add"
                    onPress={handleCustomSubmit}
                    fullWidth
                  />
                </AppCard>
              </ScrollView>
            )}
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingTop: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  closeBtn: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mealChips: {
    marginBottom: 10,
  },
  modeRow: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 4,
    gap: 4,
    marginBottom: 10,
  },
  modeBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeText: {
    fontWeight: '500',
  },
  modeActiveText: {
    fontWeight: '700',
  },
  feedbackCard: {
    marginBottom: 10,
  },
  feedbackText: {
    fontWeight: '600',
    textAlign: 'center',
  },
  searchInput: {
    marginBottom: 10,
  },
  listContent: {
    paddingBottom: 24,
  },
  catalogCard: {
    marginBottom: 8,
  },
  catalogRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  catalogInfo: {
    flex: 1,
    gap: 2,
  },
  quickAddBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 12,
  },
  quickAddText: {
    fontWeight: '700',
  },
  emptyCard: {
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  emptySub: {
    textAlign: 'center',
    marginBottom: 4,
  },
  formScroll: {
    paddingBottom: 24,
  },
  formCard: {
    gap: 12,
  },
  fieldGroup: {
    gap: 6,
  },
  macroInputsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  macroField: {
    flex: 1,
    gap: 6,
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 44,
  },
});

export default FoodLoggerModal;
