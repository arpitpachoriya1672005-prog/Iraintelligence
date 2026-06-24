package com.iraintelligence.widget

import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.glance.Button
import androidx.glance.GlanceModifier
import androidx.glance.action.Action
import androidx.glance.action.clickable
import androidx.glance.layout.Alignment
import androidx.glance.layout.Column
import androidx.glance.layout.Spacer
import androidx.glance.layout.height
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle

@Composable
fun LargeWidgetContent(
    state: WidgetUiState,
    palette: WidgetPalette,
    openHome: Action,
) {
    Column(
        modifier = GlanceModifier.clickable(openHome),
        horizontalAlignment = Alignment.Start
    ) {
        Text(
            text = "Ira",
            style = TextStyle(
                color = palette.onBackground,
                fontSize = 18.sp,
                fontWeight = FontWeight.Bold
            )
        )
        Spacer(modifier = GlanceModifier.height(12.dp))
        val eventLine = state.nextEventTitle.ifEmpty { "No upcoming event in snapshot" }
        Text(
            text = "Next: $eventLine",
            style = TextStyle(
                color = palette.accent,
                fontSize = 14.sp
            ),
            maxLines = 2
        )
        Spacer(modifier = GlanceModifier.height(8.dp))
        val previewLine = when {
            state.previewSender.isNotEmpty() -> "${state.previewSender}: ${state.previewText}"
            state.previewText.isNotEmpty() -> state.previewText
            else -> "Open the app to refresh context"
        }
        Text(
            text = previewLine,
            style = TextStyle(
                color = palette.muted,
                fontSize = 14.sp
            ),
            maxLines = 2
        )
        Spacer(modifier = GlanceModifier.height(12.dp))
        Text(
            text = state.suggestionMessage,
            style = TextStyle(
                color = palette.muted,
                fontSize = 13.sp
            ),
            maxLines = 3
        )
        Text(
            text = "Source: ${state.suggestionSource}",
            style = TextStyle(
                color = palette.muted,
                fontSize = 11.sp
            )
        )
        Spacer(modifier = GlanceModifier.height(12.dp))
        Button(
            text = "Open Ira",
            onClick = openHome
        )
    }
}
