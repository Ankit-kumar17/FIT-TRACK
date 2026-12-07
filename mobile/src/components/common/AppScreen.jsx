import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/src/hooks/useTheme';

export function AppScreen({
  children,
  scroll = true,
  edges = ['top', 'left', 'right'],
  keyboardAvoiding = false,
  refreshControl,
  contentContainerStyle,
  style,
}) {
  const { colors, tokens } = useTheme();

  const innerContent = scroll ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      refreshControl={refreshControl}
      contentContainerStyle={[
        styles.scrollContent,
        {
          paddingHorizontal: tokens.layout.screenPadding,
          paddingTop: tokens.spacing.md,
          paddingBottom: tokens.spacing.xxxl,
        },
        contentContainerStyle,
      ]}>
      <View style={[styles.centeredColumn, { maxWidth: tokens.layout.maxContentWidth }]}>
        {children}
      </View>
    </ScrollView>
  ) : (
    <View
      style={[
        styles.flex,
        {
          paddingHorizontal: tokens.layout.screenPadding,
          paddingTop: tokens.spacing.md,
        },
        contentContainerStyle,
      ]}>
      <View style={[styles.centeredColumn, styles.flex, { maxWidth: tokens.layout.maxContentWidth }]}>
        {children}
      </View>
    </View>
  );

  return (
    <SafeAreaView edges={edges} style={[styles.flex, { backgroundColor: colors.background }, style]}>
      <StatusBar style={colors.statusBarStyle} />
      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {innerContent}
        </KeyboardAvoidingView>
      ) : (
        innerContent
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  centeredColumn: {
    width: '100%',
    alignSelf: 'center',
  },
});

export default AppScreen;
