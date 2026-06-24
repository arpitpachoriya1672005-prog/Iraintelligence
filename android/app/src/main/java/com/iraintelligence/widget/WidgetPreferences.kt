package com.iraintelligence.widget

import android.content.Context
import org.json.JSONObject

data class WidgetUiState(
    val unreadCount: Int,
    val previewSender: String,
    val previewText: String,
    val nextEventTitle: String,
    val suggestionMessage: String,
    val suggestionSource: String,
)

object WidgetPreferences {
    const val PREFS_NAME = "ira_widget"
    const val KEY_SNAPSHOT = "snapshot"

    fun read(context: Context): WidgetUiState {
        val raw = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .getString(KEY_SNAPSHOT, null)
            ?: return defaultState()
        return parse(raw)
    }

    private fun defaultState() = WidgetUiState(
        unreadCount = 0,
        previewSender = "",
        previewText = "Open Ira to sync messages",
        nextEventTitle = "",
        suggestionMessage = "Ira feels present when you grant calendar and health access.",
        suggestionSource = "onboarding",
    )

    private fun parse(json: String): WidgetUiState {
        return try {
            val o = JSONObject(json)
            val unread = o.optInt("unreadCount", 0)
            val latest = o.optJSONObject("latestMessage")
            val sender = latest?.optString("sender", "") ?: ""
            val text = latest?.optString("text", "") ?: ""
            val sug = o.optJSONObject("suggestion")
            val sugMsg = sug?.optString("message", "") ?: ""
            val sugSrc = sug?.optString("source", "") ?: ""
            val next = o.optString("nextEventTitle", "")
            WidgetUiState(
                unreadCount = unread,
                previewSender = sender,
                previewText = text.ifEmpty { defaultState().previewText },
                nextEventTitle = next,
                suggestionMessage = sugMsg.ifEmpty { defaultState().suggestionMessage },
                suggestionSource = sugSrc.ifEmpty { defaultState().suggestionSource },
            )
        } catch (_: Exception) {
            defaultState()
        }
    }
}
