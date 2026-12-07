import { Stack, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppScreen, AppText } from '@/src/components/common';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <AppScreen scroll={false}>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <View style={styles.container}>
        <AppCard style={styles.card}>
          <AppText variant="title" style={styles.title}>
            Screen Not Found
          </AppText>
          <AppText variant="caption" style={styles.subtitle}>
            The route you opened does not exist in FitTrack.
          </AppText>
          <AppButton
            title="Back to Home"
            icon="home"
            onPress={() => router.replace('/(tabs)')}
            fullWidth
          />
        </AppCard>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    alignItems: 'center',
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: 20,
    textAlign: 'center',
  },
});
