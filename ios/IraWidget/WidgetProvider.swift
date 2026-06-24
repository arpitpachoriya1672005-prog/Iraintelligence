import WidgetKit
import SwiftUI

struct WidgetProvider: TimelineProvider {
    // Uses Shared AppGroup UserDefaults in production to read from React Native host.
    func placeholder(in context: Context) -> WidgetEntry {
        WidgetEntry(date: Date(), unreadCount: 3, latestMessage: "Alex: See you then!", suggestionText: "Upcoming: Sync in 15 mins", suggestionCategory: "calendar")
    }

    func getSnapshot(in context: Context, completion: @escaping (WidgetEntry) -> ()) {
        let entry = WidgetEntry(date: Date(), unreadCount: 3, latestMessage: "Alex: See you then!", suggestionText: "Upcoming: Sync in 15 mins", suggestionCategory: "calendar")
        completion(entry)
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<Entry>) -> ()) {
        var entries: [WidgetEntry] = []

        // Generate a timeline consisting of five entries an hour apart, starting from the current date.
        // For Context Intelligence, Timeline can vary by time-of-day.
        let currentDate = Date()
        for hourOffset in 0 ..< 5 {
            let entryDate = Calendar.current.date(byAdding: .hour, value: hourOffset, to: currentDate)!
            let entry = WidgetEntry(
                date: entryDate,
                unreadCount: Int.random(in: 0...5),
                latestMessage: "Message preview...",
                suggestionText: hourOffset % 2 == 0 ? "You've had 4 meetings. Take a break." : "Prep for 1-on-1 with Sarah.",
                suggestionCategory: hourOffset % 2 == 0 ? "wellness" : "calendar"
            )
            entries.append(entry)
        }

        let timeline = Timeline(entries: entries, policy: .atEnd)
        completion(timeline)
    }
}
