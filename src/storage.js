import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'foodkeeper:v1';

export async function loadData() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return { pantry: [], shopping: [] };
    const data = JSON.parse(raw);
    return { pantry: data.pantry || [], shopping: data.shopping || [] };
  } catch (e) {
    return { pantry: [], shopping: [] };
  }
}

export async function saveData(data) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    // storage failure should not crash the app
  }
}
