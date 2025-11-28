import type { HybridObject } from 'react-native-nitro-modules';

export interface ReactNativePersistentStorage
  extends HybridObject<{ ios: 'swift'; android: 'kotlin' }> {
  setItem(key: string, value: string): void;
  getItem(key: string): string | undefined;
  removeItem(key: string): void;
  clear(): void;
}
