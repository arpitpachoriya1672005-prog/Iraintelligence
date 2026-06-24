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
import androidx.glance.layout.Row
import androidx.glance.layout.Spacer
import androidx.glance.layout.height
import androidx.glance.layout.width
import androidx.glance.text.FontWeight
import androidx.glance.text.Text
import androidx.glance.text.TextStyle

@Composable
fun MediumWidgetContent(
    state: WidgetUiState,
    palette: WidgetPalette,
    openHome: Action,
) {
    Column(
        modifier = GlanceModifier.clickable(openHome),
        horizontalAlignment = Alignment.Start
    ) {
        Text(
            text = if (state.unreadCount > 0) "${state.unreadCount} unread" else "No unread",
            style = TextStyle(
                color = palette.onBackground,
                fontSize = 16.sp,
                fontWeight = FontWeight.Bold
            )
        )
        Spacer(modifier = GlanceModifier.height(12.dp))
        val previewLine = when {
            state.previewSender.isNotEmpty() && state.previewText.isNotEmpty() ->
                "${state.previewSender}: ${state.previewText}"
            state.previewText.isNotEmpty() -> state.previewText
            else -> "Message preview appears here"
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
        Row {
            Button(
                text = "Reply",
                onClick = openHome
            )
            Spacer(modifier = GlanceModifier.width(8.dp))
            Button(
                text = "Mark read",
                onClick = openHome
            )
        }
    }
}
