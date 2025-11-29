import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../src/context/AppContext';

export default function HomeScreen() {
  const router = useRouter();
  const { rosterConfig } = useApp();

  if (!rosterConfig) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 16 }}>
          FIFO Roster Setup
        </Text>
        <Text style={{ marginBottom: 24 }}>
          Let’s set up your roster to get started.
        </Text>
        <Button title="Start Setup" onPress={() => router.push('/setup/roster')} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 12 }}>
        Welcome back
      </Text>
      <Button title="Open Calendar" onPress={() => router.push('/calendar')} />
    </View>
  );
}

