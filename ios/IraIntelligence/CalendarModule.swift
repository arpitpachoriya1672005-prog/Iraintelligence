import EventKit
import Foundation

@objc(CalendarModule)
class CalendarModule: NSObject {

    let eventStore = EKEventStore()

    @objc
    func getEvents(
        _ startDate: Double,
        endDate: Double,
        resolver: @escaping RCTPromiseResolveBlock,
        rejecter: @escaping RCTPromiseRejectBlock
    ) {
        let completion: (Bool, Error?) -> Void = { granted, error in
            if let err = error {
                rejecter("CALENDAR_ERROR", err.localizedDescription, err)
                return
            }
            guard granted else {
                rejecter("CALENDAR_PERMISSION_DENIED", "Calendar permission denied.", nil)
                return
            }

            let start = Date(timeIntervalSince1970: startDate)
            let end = Date(timeIntervalSince1970: endDate)
            let predicate = self.eventStore.predicateForEvents(withStart: start, end: end, calendars: nil)
            let events = self.eventStore.events(matching: predicate)

            let result: [[String: Any]] = events.map { event in
                let attendeeNames: [String] = (event.attendees ?? []).map { participant in
                    let n = participant.name.trimmingCharacters(in: .whitespacesAndNewlines)
                    return n.isEmpty ? participant.url.absoluteString : n
                }
                return [
                    "id": event.eventIdentifier ?? UUID().uuidString,
                    "title": event.title ?? "",
                    "description": event.notes ?? "",
                    "startDate": event.startDate.timeIntervalSince1970,
                    "endDate": event.endDate.timeIntervalSince1970,
                    "location": event.location ?? "",
                    "isAllDay": event.isAllDay,
                    "attendees": attendeeNames,
                ]
            }
            resolver(result)
        }

        if #available(iOS 17.0, *) {
            eventStore.requestFullAccessToEvents(completion: completion)
        } else {
            eventStore.requestAccess(to: .event, completion: completion)
        }
    }

    @objc
    static func requiresMainQueueSetup() -> Bool {
        false
    }
}
