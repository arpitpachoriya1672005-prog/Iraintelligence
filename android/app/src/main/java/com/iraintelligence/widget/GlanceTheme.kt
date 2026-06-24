package com.iraintelligence.widget

import androidx.compose.runtime.Composable
import androidx.glance.unit.ColorProvider
import android.graphics.Color

data class WidgetPalette(
    val background: ColorProvider,
    val onBackground: ColorProvider,
    val accent: ColorProvider,
    val muted: ColorProvider,
)

fun paletteForSystemDark(isDark: Boolean): WidgetPalette {
    return if (isDark) {
        WidgetPalette(
            background = ColorProvider(Color.parseColor("#121212")),
            onBackground = ColorProvider(Color.WHITE),
            accent = ColorProvider(Color.parseColor("#BB86FC")),
            muted = ColorProvider(Color.parseColor("#B0B0B0")),
        )
    } else {
        WidgetPalette(
            background = ColorProvider(Color.parseColor("#F5F5F5")),
            onBackground = ColorProvider(Color.parseColor("#1C1B1F")),
            accent = ColorProvider(Color.parseColor("#6200EE")),
            muted = ColorProvider(Color.parseColor("#49454F")),
        )
    }
}

@Composable
fun GlanceThemed(palette: WidgetPalette, content: @Composable (WidgetPalette) -> Unit) {
    content(palette)
}
