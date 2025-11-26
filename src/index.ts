import { NitroModules } from 'react-native-nitro-modules'
import type { PersistentStorage as PersistentStorageInterface } from './specs/PersistentStorage.nitro'

export const PersistentStorage =
  NitroModules.createHybridObject<PersistentStorageInterface>(
    'PersistentStorage'
  )
