import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppIcon } from '@/src/components/common/AppIcon';
import { useTheme } from '@/src/hooks/useTheme';

export function SearchInput({
  value,
  onChangeText,
  placeholder = 'Search...',
  style,
  accessibilityLabel = 'Search',
}) {
  const { colors, tokens } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderRadius: tokens.radius.md,
          minHeight: tokens.layout.minTouchTarget,
        },
        style,
      ]}>
      <AppIcon name="search" size={18} color={colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        accessibilityLabel={accessibilityLabel}
        returnKeyType="search"
        autoCorrect={false}
        style={[
          styles.input,
          tokens.typography.body,
          { color: colors.text },
        ]}
      />
      {value ? (
        <Pressable
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={8}
          style={({ pressed }) => [
            styles.clearButton,
            {
              backgroundColor: colors.surfaceElevated,
              borderRadius: tokens.radius.pill,
              opacity: pressed ? 0.7 : 1,
            },
          ]}>
          <AppIcon name="close" size={14} color={colors.textSecondary} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
  },
  clearButton: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SearchInput;
