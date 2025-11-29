import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from '../models/roster';

const KEY = 'FIFO_ROSTER_STATE_V1';

export async function loadState(): Promise<AppState | null> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    if (!json) return null;
    return JSON.parse(json);
  } catch (e) {
    console.warn('Failed to load state', e);
    return null;
  }
}

export async function saveState(state: AppState): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save state', e);
  }
}
