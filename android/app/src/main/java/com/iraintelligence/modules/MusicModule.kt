package com.iraintelligence.modules

import android.content.ContentResolver
import android.database.Cursor
import android.provider.MediaStore
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class MusicModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "MusicModule"
    }

    @ReactMethod
    fun getMusicHistory(promise: Promise) {
        val cr: ContentResolver = reactApplicationContext.contentResolver
        // Fallback: Using MediaStore Audio to get recent audio files. 
        // Real listening history cross-app would require NotificationListenerService
        val uri = MediaStore.Audio.Media.EXTERNAL_CONTENT_URI
        val projection = arrayOf(
            MediaStore.Audio.Media._ID,
            MediaStore.Audio.Media.TITLE,
            MediaStore.Audio.Media.ARTIST,
            MediaStore.Audio.Media.DATE_ADDED
        )
        
        var cur: Cursor? = null
        try {
            // Some Android versions don't allow LIMIT in sortOrder. 
            // We'll fetch all and limit in the loop for cross-version stability.
            cur = cr.query(uri, projection, null, null, MediaStore.Audio.Media.DATE_ADDED + " DESC")
            val musicArray = Arguments.createArray()

            cur?.let {
                var count = 0
                while (it.moveToNext() && count < 20) {
                    val trackMap = Arguments.createMap()
                    trackMap.putString("trackId", it.getString(0))
                    trackMap.putString("title", it.getString(1))
                    trackMap.putString("artist", it.getString(2))
                    trackMap.putDouble("playedAt", it.getLong(3).toDouble() * 1000)
                    trackMap.putInt("playCount", 1) // Dummy count for approximation
                    
                    musicArray.pushMap(trackMap)
                    count++
                }
            }
            promise.resolve(musicArray)
        } catch (e: SecurityException) {
            promise.reject("MUSIC_PERMISSION_DENIED", "Storage/Media permission denied.")
        } catch (e: Exception) {
            promise.reject("MUSIC_ERROR", e)
        } finally {
            cur?.close()
        }
    }
}
