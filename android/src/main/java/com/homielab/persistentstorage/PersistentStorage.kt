package com.homielab.persistentstorage

import android.content.Context
import com.margelo.nitro.NitroModules
import com.margelo.nitro.persistentstorage.HybridPersistentStorageSpec
import androidx.core.content.edit

class PersistentStorage: HybridPersistentStorageSpec(){
    private val preferenceName: String = "persistent-storage"
    private val appContext: Context by lazy {
        NitroModules.applicationContext
            ?: throw IllegalStateException("ApplicationContext is not available.")
    }
    private val sharedPref by lazy {
        appContext.getSharedPreferences(preferenceName, Context.MODE_PRIVATE)
    }

    override fun setItem(key: String, value: String) {
        sharedPref.edit {
            putString(key, value)
        }
    }

    override fun getItem(key: String): String? {
        return sharedPref.getString(key, null)
    }

    override fun removeItem(key: String) {
        sharedPref.edit {
            remove(key)
        }
    }

    override fun clear() {
        sharedPref.edit {
            clear()
        }
    }

}