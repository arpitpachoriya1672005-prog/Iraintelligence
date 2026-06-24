import SwiftUI
import WidgetKit

struct MediumWidgetView: View {
    var entry: WidgetProvider.Entry

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("\(entry.unreadCount) Unread Messages")
                .font(.headline)
                .bold()
                .foregroundColor(.white)
            
            Text(entry.latestMessage)
                .font(.subheadline)
                .foregroundColor(.gray)
                .lineLimit(2)
            
            Spacer()
            
            HStack {
                Link(destination: URL(string: "iraintelligence://reply")!) {
                    Text("Reply")
                        .font(.caption)
                        .padding(.vertical, 4)
                        .padding(.horizontal, 12)
                        .background(Color.purple.opacity(0.8))
                        .cornerRadius(8)
                        .foregroundColor(.white)
                }
                
                Link(destination: URL(string: "iraintelligence://markread")!) {
                    Text("Mark Read")
                        .font(.caption)
                        .padding(.vertical, 4)
                        .padding(.horizontal, 12)
                        .background(Color.gray.opacity(0.5))
                        .cornerRadius(8)
                        .foregroundColor(.white)
                }
            }
        }
        .padding()
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.black)
    }
}
