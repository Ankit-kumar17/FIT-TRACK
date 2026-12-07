import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { AppText } from '@/src/components/common/AppText';
import { useTheme } from '@/src/hooks/useTheme';

export function FilterChipRow({
  options = [],
  selectedValue,
  onSelect,
  style,
}) {
  const { colors, tokens } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.row, style]}>
      {options.map((option) => {
        const key = typeof option === 'string' ? option : option.key;
        const label = typeof option === 'string' ? option : option.label;
        const isActive = selectedValue === key;

        return (
          <Pressable
            key={key}
            onPress={() => onSelect(key)}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            style={({ pressed }) => [
              styles.chip,
              {
                backgroundColor: isActive ? colors.accent : colors.surface,
                borderColor: isActive ? colors.accent : colors.border,
                borderRadius: tokens.radius.pill,
                minHeight: tokens.layout.minTouchTarget - 8,
                opacity: pressed ? 0.82 : 1,
              },
            ]}>
            <AppText
              variant="caption"
              color={isActive ? colors.onAccent : colors.textSecondary}
              style={isActive ? styles.activeLabel : styles.label}>
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    borderWidth: 1,
    paddingHorizontal: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontWeight: '500',
  },
  activeLabel: {
    fontWeight: '700',
  },
});

export default FilterChipRow;
