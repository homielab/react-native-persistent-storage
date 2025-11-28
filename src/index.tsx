import { NitroModules } from 'react-native-nitro-modules';
import type { ReactNativePersistentStorage } from './ReactNativePersistentStorage.nitro';

export const PersistentStorage =
  NitroModules.createHybridObject<ReactNativePersistentStorage>(
    'ReactNativePersistentStorage'
  );
