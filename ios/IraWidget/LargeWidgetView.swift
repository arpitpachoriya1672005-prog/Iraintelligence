import SwiftUI
import WidgetKit

struct LargeWidgetView: View {
    var entry: WidgetProvider.Entry

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Good Afternoon, Ira")
                .font(.title2)
                .bold()
                .foregroundColor(.white)
            
            Divider().background(Color.gray)
            
            HStack {
                Image(systemName: "calendar")
                    .foregroundColor(.cyan)
                Text("Upcoming: Sync in 15 mins")
                    .font(.body)
                    .foregroundColor(.cyan)
            }
            
            HStack {
                Image(systemName: "heart.fill")
                    .foregroundColor(.pink)
                Text(entry.suggestionText)
                    .font(.body)
                    .foregroundColor(.gray)
                    .lineLimit(3)
            }
            
            Spacer()
            
            Link(destination: URL(string: "iraintelligence://join")!) {
                Text("Join Meeting")
                    .font(.subheadline)
                    .padding()
                    .frame(maxWidth: .infinity)
                    .background(Color.blue)
                    .cornerRadius(8)
                    .foregroundColor(.white)
            }
        }
        .padding()
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Color.black)
    }
}
