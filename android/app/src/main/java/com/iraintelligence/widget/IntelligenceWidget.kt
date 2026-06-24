package com.iraintelligence.widget

import android.content.Context
import android.content.res.Configuration
import androidx.compose.ui.unit.dp
import androidx.glance.GlanceId
import androidx.glance.GlanceModifier
import androidx.glance.appwidget.GlanceAppWidget
import androidx.glance.appwidget.SizeMode
import androidx.glance.appwidget.provideContent
import androidx.glance.background
import androidx.glance.layout.Alignment
import androidx.glance.layout.Column
import androidx.glance.layout.fillMaxSize
import androidx.glance.layout.padding
import androidx.glance.LocalSize

class IntelligenceWidget : GlanceAppWidget() {

    override val sizeMode = SizeMode.Exact

    override suspend fun provideGlance(context: Context, id: GlanceId) {
        val state = WidgetPreferences.read(context)
        val isDark = (context.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) ==
            Configuration.UI_MODE_NIGHT_YES
        val palette = paletteForSystemDark(isDark)
        val openHome = openAppAction(context, "home")
        val openChat = openAppAction(context, "chat")

        provideContent {
            val size = LocalSize.current
            GlanceThemed(palette) { colors ->
                Column(
                    modifier = GlanceModifier.fillMaxSize()
                        .background(colors.background)
                        .padding(16.dp),
                    verticalAlignment = Alignment.Top,
                    horizontalAlignment = Alignment.Start
                ) {
                    when {
                        size.width <= 150.dp -> SmallWidgetContent(state, colors, openHome, openChat)
                        size.width <= 280.dp -> MediumWidgetContent(state, colors, openHome)
                        else -> LargeWidgetContent(state, colors, openHome)
                    }
                }
            }
        }
    }
}
