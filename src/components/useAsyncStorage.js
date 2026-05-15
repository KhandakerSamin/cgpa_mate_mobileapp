import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useAsyncStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [hydrated, setHydrated] = useState(false);

  // Load from AsyncStorage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const stored = await AsyncStorage.getItem(key);
        if (stored !== null) {
          setValue(JSON.parse(stored));
        }
      } catch (err) {
        console.error('Failed to load from AsyncStorage:', err);
      } finally {
        setHydrated(true);
      }
    };
    loadData();
  }, [key]);

  // Save to AsyncStorage when value changes
  useEffect(() => {
    if (!hydrated) return;
    const saveData = async () => {
      try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
      } catch (err) {
        console.error('Failed to save to AsyncStorage:', err);
      }
    };
    saveData();
  }, [key, value, hydrated]);

  return [value, setValue, hydrated];
}
