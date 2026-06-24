package com.iraintelligence.modules

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class HealthModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "HealthModule"
    }

    @ReactMethod
    fun checkPermission(promise: Promise) {
        // Mock permission check: in a real app, check Google Fit or Health Connect
        promise.resolve(true)
    }

    @ReactMethod
    fun requestPermission(promise: Promise) {
        // Mock request: in a real app, trigger permission dialog
        promise.resolve(true)
    }

    @ReactMethod
    fun getHealthData(promise: Promise) {
        try {
            // Mocking health data since Google Fit API requires OAuth configuration
            // In a real app, integrate Google Fit SDK or Android Health Connect SDK here.
            val healthMap = Arguments.createMap()
            // Setting low steps to trigger the "Time for a walk?" nudge in the UI
            healthMap.putInt("stepsToday", 1200)
            healthMap.putInt("sleepMinutesLastNight", 420) // 7 hours
            healthMap.putDouble("lastUpdated", System.currentTimeMillis().toDouble())
            
            promise.resolve(healthMap)
        } catch (e: Exception) {
            promise.reject("HEALTH_ERROR", e)
        }
    }
}
