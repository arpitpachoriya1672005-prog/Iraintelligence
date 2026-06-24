package com.iraintelligence.modules

import android.app.usage.UsageStatsManager
import android.content.Context
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import java.util.Calendar

class AppUsageModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "AppUsageModule"
    }

    @ReactMethod
    fun checkPermission(promise: Promise) {
        val usageStatsManager = reactApplicationContext.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
        val cal = Calendar.getInstance()
        val queryUsageStats = usageStatsManager.queryUsageStats(
            UsageStatsManager.INTERVAL_DAILY,
            cal.timeInMillis - 1000 * 60, // check last minute
            System.currentTimeMillis()
        )
        val isGranted = queryUsageStats != null && queryUsageStats.isNotEmpty()
        promise.resolve(isGranted)
    }

    @ReactMethod
    fun requestPermission(promise: Promise) {
        try {
            val intent = android.content.Intent(android.provider.Settings.ACTION_USAGE_ACCESS_SETTINGS)
            intent.addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)
            reactApplicationContext.startActivity(intent)
            promise.resolve(true)
        } catch (e: Exception) {
            promise.reject("USAGE_INTENT_ERROR", e)
        }
    }

    @ReactMethod
    fun getAppUsageStats(promise: Promise) {
        try {
            val usageStatsManager = reactApplicationContext.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
            val cal = Calendar.getInstance()
            cal.add(Calendar.DAY_OF_YEAR, -1)
            
            val queryUsageStats = usageStatsManager.queryUsageStats(
                UsageStatsManager.INTERVAL_DAILY,
                cal.timeInMillis,
                System.currentTimeMillis()
            )

            val usageArray = Arguments.createArray()
            
            if (queryUsageStats != null && queryUsageStats.isNotEmpty()) {
                for (usageStat in queryUsageStats) {
                    if (usageStat.totalTimeInForeground > 0) {
                        val statMap = Arguments.createMap()
                        statMap.putString("packageName", usageStat.packageName)
                        statMap.putDouble("totalTimeInForeground", usageStat.totalTimeInForeground.toDouble())
                        statMap.putDouble("lastTimeUsed", usageStat.lastTimeUsed.toDouble())
                        usageArray.pushMap(statMap)
                    }
                }
            }
            promise.resolve(usageArray)
        } catch (e: SecurityException) {
            promise.reject("USAGE_PERMISSION_DENIED", "Usage stats permission denied.")
        } catch (e: Exception) {
            promise.reject("USAGE_ERROR", e)
        }
    }
}
