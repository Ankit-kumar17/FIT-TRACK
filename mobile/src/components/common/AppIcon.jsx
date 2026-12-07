import { SymbolView } from 'expo-symbols';
import { StyleSheet, Text } from 'react-native';

import { useTheme } from '@/src/hooks/useTheme';

const ICON_MAP = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  workout: { ios: 'dumbbell.fill', android: 'fitness_center', web: 'fitness_center' },
  nutrition: { ios: 'fork.knife', android: 'restaurant', web: 'restaurant' },
  progress: { ios: 'chart.xyaxis.line', android: 'monitoring', web: 'monitoring' },
  profile: { ios: 'person.crop.circle.fill', android: 'person', web: 'person' },
  sun: { ios: 'sun.max.fill', android: 'light_mode', web: 'light_mode' },
  moon: { ios: 'moon.fill', android: 'dark_mode', web: 'dark_mode' },
  system: { ios: 'circle.lefthalf.filled', android: 'contrast', web: 'contrast' },
  bolt: { ios: 'bolt.fill', android: 'bolt', web: 'bolt' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  chevronRight: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  arrowForward: { ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' },
  timer: { ios: 'timer', android: 'timer', web: 'timer' },
  flame: { ios: 'flame.fill', android: 'local_fire_department', web: 'local_fire_department' },
  water: { ios: 'drop.fill', android: 'water_drop', web: 'water_drop' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  add: { ios: 'plus', android: 'add', web: 'add' },
  settings: { ios: 'gearshape.fill', android: 'settings', web: 'settings' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  play: { ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' },
  tune: { ios: 'slider.horizontal.3', android: 'tune', web: 'tune' },
  trophy: { ios: 'trophy.fill', android: 'emoji_events', web: 'emoji_events' },
  calendar: { ios: 'calendar', android: 'calendar_today', web: 'calendar_today' },
  trendingUp: { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up', web: 'trending_up' },
  minus: { ios: 'minus', android: 'remove', web: 'remove' },
  chevronDown: { ios: 'chevron.down', android: 'keyboard_arrow_down', web: 'keyboard_arrow_down' },
  chevronUp: { ios: 'chevron.up', android: 'keyboard_arrow_up', web: 'keyboard_arrow_up' },
  checkCircle: { ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' },
  schedule: { ios: 'clock.fill', android: 'schedule', web: 'schedule' },
  pause: { ios: 'pause.fill', android: 'pause', web: 'pause' },
  replay: { ios: 'arrow.counterclockwise', android: 'replay', web: 'replay' },
  trash: { ios: 'trash', android: 'delete', web: 'delete' },
  history: { ios: 'clock.arrow.circlepath', android: 'history', web: 'history' },
  doneAll: { ios: 'checkmark.circle', android: 'done_all', web: 'done_all' },
  breakfast: { ios: 'sunrise.fill', android: 'wb_twilight', web: 'wb_twilight' },
  lunch: { ios: 'sun.max.fill', android: 'lunch_dining', web: 'lunch_dining' },
  dinner: { ios: 'moon.stars.fill', android: 'dinner_dining', web: 'dinner_dining' },
  snack: { ios: 'cup.and.saucer.fill', android: 'local_cafe', web: 'local_cafe' },
  leaf: { ios: 'leaf.fill', android: 'nutrition', web: 'nutrition' },
  weight: { ios: 'scalemass.fill', android: 'monitor_weight', web: 'monitor_weight' },
  trendingDown: { ios: 'chart.line.downtrend.xyaxis', android: 'trending_down', web: 'trending_down' },
  barChart: { ios: 'chart.bar.fill', android: 'bar_chart', web: 'bar_chart' },
  medal: { ios: 'medal.fill', android: 'military_tech', web: 'military_tech' },
  bell: { ios: 'bell.fill', android: 'notifications', web: 'notifications' },
  shield: { ios: 'lock.shield.fill', android: 'shield', web: 'shield' },
  edit: { ios: 'pencil', android: 'edit', web: 'edit' },
  flag: { ios: 'flag.fill', android: 'flag', web: 'flag' },
};

export function AppIcon({ name, size = 20, color, weight = 'medium', style }) {
  const { colors } = useTheme();
  const resolvedColor = color ?? colors.text;
  const symbolName = ICON_MAP[name] || ICON_MAP.bolt;

  return (
    <SymbolView
      name={symbolName}
      size={size}
      tintColor={resolvedColor}
      weight={weight}
      style={style}
      fallback={
        <Text style={[styles.fallback, { color: resolvedColor, fontSize: size * 0.75 }]}>
          •
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    textAlign: 'center',
    fontWeight: '700',
  },
});

export default AppIcon;
