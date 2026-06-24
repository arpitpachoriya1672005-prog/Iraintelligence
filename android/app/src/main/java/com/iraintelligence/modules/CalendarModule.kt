package com.iraintelligence.modules

import android.content.ContentResolver
import android.database.Cursor
import android.provider.CalendarContract
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class CalendarModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "CalendarModule"
    }

    @ReactMethod
    fun getEvents(startDate: Double, endDate: Double, promise: Promise) {
        val cr: ContentResolver = reactApplicationContext.contentResolver
        val uri = CalendarContract.Events.CONTENT_URI
        val projection = arrayOf(
            CalendarContract.Events._ID,
            CalendarContract.Events.TITLE,
            CalendarContract.Events.DESCRIPTION,
            CalendarContract.Events.DTSTART,
            CalendarContract.Events.DTEND,
            CalendarContract.Events.EVENT_LOCATION,
            CalendarContract.Events.ALL_DAY
        )
        val selection = "(${CalendarContract.Events.DTSTART} >= ?) AND (${CalendarContract.Events.DTSTART} <= ?)"
        val selectionArgs = arrayOf(startDate.toLong().toString(), endDate.toLong().toString())
        
        var cur: Cursor? = null
        try {
            cur = cr.query(uri, projection, selection, selectionArgs, CalendarContract.Events.DTSTART + " ASC")
            val eventsArray = Arguments.createArray()

            cur?.let {
                while (it.moveToNext()) {
                    val eventMap = Arguments.createMap()
                    eventMap.putString("id", it.getString(0))
                    eventMap.putString("title", it.getString(1))
                    eventMap.putString("description", it.getString(2))
                    eventMap.putDouble("startDate", it.getLong(3).toDouble())
                    eventMap.putDouble("endDate", it.getLong(4).toDouble())
                    eventMap.putString("location", it.getString(5))
                    eventMap.putBoolean("isAllDay", it.getInt(6) == 1)
                    
                    val attendeesArray = Arguments.createArray()
                    // attendees subquery could go here if needed
                    eventMap.putArray("attendees", attendeesArray)
                    
                    eventsArray.pushMap(eventMap)
                }
            }
            promise.resolve(eventsArray)
        } catch (e: SecurityException) {
            promise.reject("CALENDAR_PERMISSION_DENIED", "Calendar permission denied.")
        } catch (e: Exception) {
            promise.reject("CALENDAR_ERROR", e)
        } finally {
            cur?.close()
        }
    }
}
