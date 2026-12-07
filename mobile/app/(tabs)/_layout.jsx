import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon } from '@/src/components/common';
import { TAB_ITEMS } from '@/src/constants/navigation';
import { useTheme } from '@/src/hooks/useTheme';

function TabBarIcon({ name, focused, color }) {
  const { isDark, colors, tokens } = useTheme();
  const iconColor = focused ? (isDark ? colors.accent : colors.onAccent) : color;
  const pillColor = focused ? (isDark ? colors.accentSoft : colors.accent) : 'transparent';

  return (
    <View
      style={[
        styles.iconPill,
        {
          backgroundColor: pillColor,
          borderRadius: tokens.radius.pill,
        },
      ]}>
      <AppIcon name={name} size={20} color={iconColor} />
    </View>
  );
}

export default function TabLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 12 : 8);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.tabBarBorder,
          borderTopWidth: 1,
          height: 58 + bottomPadding,
          paddingTop: 8,
          paddingBottom: bottomPadding,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
      }}>
      {TAB_ITEMS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused, color }) => (
              <TabBarIcon name={tab.icon} focused={focused} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconPill: {
    width: 46,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
