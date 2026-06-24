import WidgetKit
import SwiftUI

struct WidgetEntry: TimelineEntry {
    let date: Date
    let unreadCount: Int
    let latestMessage: String
    let suggestionText: String
    let suggestionCategory: String // "wellness", "calendar", etc.
}
