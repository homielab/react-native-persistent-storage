// Created by homielab.com
package com.margelo.nitro.homielab.reactnativepersistentstorage
  
import com.facebook.proguard.annotations.DoNotStrip
import android.content.Context
import com.margelo.nitro.NitroModules
import com.margelo.nitro.homielab.reactnativepersistentstorage.HybridReactNativePersistentStorageSpec
import androidx.core.content.edit

@DoNotStrip
class ReactNativePersistentStorage : HybridReactNativePersistentStorageSpec() {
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
