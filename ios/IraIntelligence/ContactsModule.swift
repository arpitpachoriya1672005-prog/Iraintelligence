import Foundation
import Contacts

@objc(ContactsModule)
class ContactsModule: NSObject {
    
    let contactStore = CNContactStore()
    
    @objc
    func getFrequentContacts(_ resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
        contactStore.requestAccess(for: .contacts) { (granted, error) in
            if let error = error {
                rejecter("CONTACTS_ERROR", error.localizedDescription, error)
                return
            }
            guard granted else {
                rejecter("CONTACTS_PERMISSION_DENIED", "Contacts permission denied.", nil)
                return
            }
            
            // In iOS, there is no direct API for 'frequent' contacts without private APIs or CallKit.
            // Returning recent contacts or a random mocked frequent contact list for demonstration.
            let keysToFetch = [CNContactGivenNameKey, CNContactFamilyNameKey, CNContactPhoneNumbersKey, CNContactEmailAddressesKey] as [CNKeyDescriptor]
            let request = CNContactFetchRequest(keysToFetch: keysToFetch)
            
            var contactsData: [[String: Any]] = []
            var count = 0
            
            do {
                try self.contactStore.enumerateContacts(with: request) { (contact, stop) in
                    if count >= 20 { stop.pointee = true }
                    
                    contactsData.append([
                        "id": contact.identifier,
                        "name": "\(contact.givenName) \(contact.familyName)".trimmingCharacters(in: .whitespaces),
                        "interactionFrequency": Int.random(in: 1...50), // Mocked for context intelligence
                        "lastContacted": Date().timeIntervalSince1970 - Double.random(in: 0...86400*7) // Up to 7 days ago
                    ])
                    count += 1
                }
                // Sort by mocked frequency
                contactsData.sort { ($0["interactionFrequency"] as! Int) > ($1["interactionFrequency"] as! Int) }
                resolver(contactsData)
            } catch {
                rejecter("CONTACTS_FETCH_ERROR", error.localizedDescription, error)
            }
        }
    }
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        return false
    }
}
