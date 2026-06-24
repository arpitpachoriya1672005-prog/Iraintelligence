import SwiftUI
import WidgetKit

struct LockScreenWidgetView: View {
    var entry: WidgetProvider.Entry

    var body: some View {
        HStack {
            Image(systemName: "message.fill")
            Text("\(entry.unreadCount)")
                .bold()
        }
        .widgetURL(URL(string: "iraintelligence://home"))
    }
}
