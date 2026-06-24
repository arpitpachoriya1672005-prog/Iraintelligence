package com.iraintelligence.modules

import android.content.Context
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.iraintelligence.widget.IntelligenceWidget
import com.iraintelligence.widget.WidgetPreferences
import androidx.glance.appwidget.updateAll
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch

class WidgetDataModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)

    override fun getName(): String = "WidgetDataModule"

    @ReactMethod
    fun setSnapshot(json: String, promise: Promise) {
        reactContext.getSharedPreferences(WidgetPreferences.PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(WidgetPreferences.KEY_SNAPSHOT, json)
            .apply()
        scope.launch {
            try {
                IntelligenceWidget().updateAll(reactContext)
                promise.resolve(true)
            } catch (e: Exception) {
                promise.reject("WIDGET_UPDATE", e.message, e)
            }
        }
    }

    @ReactMethod
    fun requestRefresh(promise: Promise) {
        scope.launch {
            try {
                IntelligenceWidget().updateAll(reactContext)
                promise.resolve(true)
            } catch (e: Exception) {
                promise.reject("WIDGET_UPDATE", e.message, e)
            }
        }
    }
}
