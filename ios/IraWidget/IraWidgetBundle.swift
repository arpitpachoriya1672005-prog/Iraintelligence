import WidgetKit
import SwiftUI

struct IraWidgetEntryView : View {
    var entry: WidgetProvider.Entry
    @Environment(\.widgetFamily) var family

    @ViewBuilder
    var body: some View {
        Group {
            switch family {
            case .systemSmall:
                SmallWidgetView(entry: entry)
            case .systemMedium:
                MediumWidgetView(entry: entry)
            case .systemLarge:
                LargeWidgetView(entry: entry)
            case .accessoryInline, .accessoryCircular, .accessoryRectangular:
                LockScreenWidgetView(entry: entry)
            @unknown default:
                SmallWidgetView(entry: entry)
            }
        }
        .widgetURL(URL(string: "iraintelligence://home"))
    }
}

@main
struct IraWidgetBundle: WidgetBundle {
    var body: some Widget {
        IraWidget()
    }
}

struct IraWidget: Widget {
    let kind: String = "IraWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: WidgetProvider()) { entry in
            IraWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("Ira Intelligence")
        .description("Contextual insights at a glance.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryRectangular, .accessoryCircular, .accessoryInline])
    }
}
