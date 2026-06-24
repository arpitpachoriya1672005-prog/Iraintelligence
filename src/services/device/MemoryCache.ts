import AsyncStorage from '@react-native-async-storage/async-storage';

export class MemoryCache {
  private static readonly LIFESPANS_MINUTES = {
    calendar: 60,
    health: 60,
    apps: 1440,
    contacts: 1440,
    music: 15,
    usage: 15,
  };

  public static get Expiry() { return this.LIFESPANS_MINUTES; }

  static async write<T>(key: string, payload: T): Promise<void> {
    try {
      const envelope = { payload, timestamp: Date.now() };
      await AsyncStorage.setItem(`mem_${key}`, JSON.stringify(envelope));
    } catch (e) {
      console.warn(`MemoryCache: Error writing ${key}`, e);
    }
  }

  static async read<T>(key: string, maxMinutes: number): Promise<T | null> {
    try {
      const raw = await AsyncStorage.getItem(`mem_${key}`);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.timestamp > maxMinutes * 60000) {
        await AsyncStorage.removeItem(`mem_${key}`);
        return null;
      }
      return parsed.payload;
    } catch (e) {
      console.warn(`MemoryCache: Error reading ${key}`, e);
      return null;
    }
  }
}
