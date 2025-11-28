// Created by homielab.com

import Foundation

class ReactNativePersistentStorage: HybridReactNativePersistentStorageSpec {
    private let suiteName = "persistent-storage"
    private let persistentStorage: UserDefaults
    
    override init() {
        self.persistentStorage = UserDefaults(suiteName: suiteName) ?? .standard
        super.init()
    }
    
    func setItem(key: String, value: String) throws {
        persistentStorage.set(value, forKey: key)
    }
    
    func getItem(key: String) throws -> String? {
        let value = persistentStorage.string(forKey: key)
        return value
    }
    
    func removeItem(key: String) throws {
        persistentStorage.removeObject(forKey: key)
    }
    
    func clear() throws {
        for (key, _) in persistentStorage.dictionaryRepresentation() {
        persistentStorage.removeObject(forKey: key)
        }
    }
}
