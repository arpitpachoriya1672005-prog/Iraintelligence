import SwiftUI
import WidgetKit

struct SmallWidgetView: View {
    var entry: WidgetProvider.Entry

    var body: some View {
        VStack(alignment: .leading) {
            Text("\(entry.unreadCount) Unread")
                .font(.headline)
                .bold()
                .foregroundColor(.white)
            
            Spacer()
            
            Link(destination: URL(string: "iraintelligence://chat")!) {
                Text("Quick Chat")
                    .font(.caption)
                    .padding(8)
                    .background(Color.purple.opacity(0.8))
                    .cornerRadius(8)
                    .foregroundColor(.white)
            }
        }
        .padding()
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.black)
    }
}
