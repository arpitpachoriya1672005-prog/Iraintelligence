package com.iraintelligence.modules

import android.content.ContentResolver
import android.database.Cursor
import android.provider.ContactsContract
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class ContactsModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "ContactsModule"
    }

    @ReactMethod
    fun getFrequentContacts(promise: Promise) {
        val cr: ContentResolver = reactApplicationContext.contentResolver
        val uri = ContactsContract.Contacts.CONTENT_URI
        val projection = arrayOf(
            ContactsContract.Contacts._ID,
            ContactsContract.Contacts.DISPLAY_NAME_PRIMARY,
            ContactsContract.Contacts.TIMES_CONTACTED,
            ContactsContract.Contacts.LAST_TIME_CONTACTED
        )
        val selection = "${ContactsContract.Contacts.TIMES_CONTACTED} > 0"
        
        var cur: Cursor? = null
        try {
            // Sort by times contacted descending
            cur = cr.query(uri, projection, selection, null, ContactsContract.Contacts.TIMES_CONTACTED + " DESC LIMIT 20")
            val contactsArray = Arguments.createArray()

            cur?.let {
                while (it.moveToNext()) {
                    val contactMap = Arguments.createMap()
                    contactMap.putString("id", it.getString(0))
                    contactMap.putString("name", it.getString(1))
                    contactMap.putInt("interactionFrequency", it.getInt(2))
                    contactMap.putDouble("lastContacted", it.getLong(3).toDouble())
                    
                    contactsArray.pushMap(contactMap)
                }
            }
            promise.resolve(contactsArray)
        } catch (e: SecurityException) {
            promise.reject("CONTACTS_PERMISSION_DENIED", "Contacts permission denied.")
        } catch (e: Exception) {
            promise.reject("CONTACTS_ERROR", e)
        } finally {
            cur?.close()
        }
    }
}
