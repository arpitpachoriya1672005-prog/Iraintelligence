package com.iraintelligence.widget

import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.glance.action.Action
import androidx.glance.appwidget.action.actionStartActivity
import com.iraintelligence.MainActivity

fun openAppAction(context: Context, path: String = "home"): Action {
    val intent = Intent(context, MainActivity::class.java).apply {
        flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        data = Uri.parse("iraintelligence://$path")
    }
    return actionStartActivity(intent)
}
