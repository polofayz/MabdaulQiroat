import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { RootNavigator } from './src/navigation/RootNavigator';
import { useProgressStore } from './src/store/progressStore';
import { colors } from './src/theme/colors';

export default function App() {
  const init = useProgressStore((s) => s.init);
  const initialized = useProgressStore((s) => s.initialized);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    init().finally(() => setReady(true));
  }, []);

  if (!ready || !initialized) {
    return (
      <View style={styles.loading}>
        <Text style={styles.logoAr}>مَبْدَأُ الْقِرَاءَةِ</Text>
        <Text style={styles.logoUz}>Mabdaul Qiroat</Text>
        <ActivityIndicator color={colors.primary} size="large" style={{ marginTop: 24 }} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  logoAr: { fontSize: 40, color: colors.primaryDark, fontWeight: '500' },
  logoUz: { fontSize: 18, color: colors.textSecondary, marginTop: 8 },
});
