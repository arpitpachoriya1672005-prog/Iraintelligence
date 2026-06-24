package com.iraintelligence.widget

import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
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
fun SmallWidgetContent(
    state: WidgetUiState,
    palette: WidgetPalette,
    openHome: Action,
    openChat: Action,
) {
    Column(horizontalAlignment = Alignment.Start) {
        Text(
            text = if (state.unreadCount > 0) "${state.unreadCount} unread" else "Inbox clear",
            style = TextStyle(
                color = palette.onBackground,
                fontSize = 16.sp,
                fontWeight = FontWeight.Bold
            ),
            modifier = GlanceModifier.clickable(openHome)
        )
        Spacer(modifier = GlanceModifier.height(8.dp))
        Text(
            text = "Quick chat",
            style = TextStyle(
                color = palette.accent,
                fontSize = 14.sp
            ),
            modifier = GlanceModifier.clickable(openChat)
        )
    }
}
