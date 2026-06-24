package com.iraintelligence.modules

import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class InstalledAppsModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "InstalledAppsModule"
    }

    @ReactMethod
    fun getInstalledApps(promise: Promise) {
        try {
            val pm = reactApplicationContext.packageManager
            val packages = pm.getInstalledApplications(PackageManager.GET_META_DATA)
            
            val appsArray = Arguments.createArray()
            
            for (app in packages) {
                // Filter out system apps if needed, but for context we might want everything or just user apps
                if (pm.getLaunchIntentForPackage(app.packageName) != null) {
                    val appMap = Arguments.createMap()
                    appMap.putString("packageName", app.packageName)
                    appMap.putString("appName", pm.getApplicationLabel(app).toString())
                    appMap.putBoolean("isInstalled", true)
                    // Basic category inference
                    appMap.putString("category", getCategory(app.packageName))
                    
                    appsArray.pushMap(appMap)
                }
            }
            promise.resolve(appsArray)
        } catch (e: Exception) {
            promise.reject("APP_LIST_ERROR", e)
        }
    }

    private fun getCategory(packageName: String): String {
        if (packageName.contains("facebook") || packageName.contains("instagram") || packageName.contains("twitter") || packageName.contains("whatsapp")) return "social"
        if (packageName.contains("google.android.apps.docs") || packageName.contains("microsoft.office")) return "productivity"
        if (packageName.contains("game") || packageName.contains("supercell")) return "game"
        if (packageName.contains("health") || packageName.contains("fitness")) return "health"
        return "other"
    }
}
