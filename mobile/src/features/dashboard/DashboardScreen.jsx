import { useRouter } from 'expo-router';
import { RefreshControl, StyleSheet } from 'react-native';

import { AppScreen, AppText } from '@/src/components/common';
import {
  DailyStatsSection,
  DashboardHeader,
  StrengthStatsSection,
  TodayWorkoutCard,
  WeeklyActivityCard,
} from '@/src/components/dashboard';
import { useDashboard } from '@/src/features/dashboard/hooks/useDashboard';
import { useTheme } from '@/src/hooks/useTheme';

export default function DashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const {
    isDemoData,
    user,
    todayWorkout,
    workoutTemplateCount,
    dailyStats,
    strengthPeriod,
    setStrengthPeriod,
    strengthStats,
    weeklyActivity,
    selectedActivityDay,
    setSelectedDayId,
    cycleTodayWorkout,
    adjustWaterMl,
    isRefreshing,
    refresh,
  } = useDashboard();

  return (
    <AppScreen
      refreshControl={
        <RefreshControl
          refreshing={isRefreshing}
          onRefresh={refresh}
          tintColor={colors.accent}
          colors={[colors.accent]}
        />
      }>
      <DashboardHeader
        user={user}
        isDemoData={isDemoData}
        onPressProfile={() => router.navigate('/(tabs)/profile')}
      />

      <TodayWorkoutCard
        workout={todayWorkout}
        canSwapWorkout={workoutTemplateCount > 1}
        onSwapWorkout={cycleTodayWorkout}
        onStartWorkout={() => router.navigate('/(tabs)/workout')}
      />

      <DailyStatsSection
        dailyStats={dailyStats}
        onAdjustWater={adjustWaterMl}
        onOpenNutrition={() => router.navigate('/(tabs)/nutrition')}
      />

      <StrengthStatsSection
        strengthStats={strengthStats}
        period={strengthPeriod}
        onChangePeriod={setStrengthPeriod}
        unit={user?.preferredUnit || 'kg'}
        onOpenProgress={() => router.navigate('/(tabs)/progress')}
      />

      <WeeklyActivityCard
        weeklyActivity={weeklyActivity}
        selectedDay={selectedActivityDay}
        onSelectDay={setSelectedDayId}
        onOpenProgress={() => router.navigate('/(tabs)/progress')}
      />

      {isDemoData ? (
        <AppText variant="caption" color={colors.textMuted} style={styles.demoFooter}>
          Displaying local sample demo data • Pull down to reset preview
        </AppText>
      ) : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  demoFooter: {
    textAlign: 'center',
    marginTop: 4,
  },
});
