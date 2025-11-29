import { Tabs } from 'expo-router';
import { AppProvider } from '../src/context/AppContext';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="light" />

      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="calendar/index" options={{ title: 'Calendar' }} />
        <Tabs.Screen name="earnings/index" options={{ title: 'Earnings' }} />
        <Tabs.Screen name="docs/index" options={{ title: 'Docs' }} />
      </Tabs>
    </AppProvider>
  );
}
