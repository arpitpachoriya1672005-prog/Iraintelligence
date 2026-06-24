import Foundation

@objc(AppUsageModule)
class AppUsageModule: NSObject {
    
    @objc
    func getAppUsageStats(_ resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
        // In iOS, actual Screen Time API (FamilyControls / DeviceActivity) is highly restricted and 
        // extensions cannot simply read global app usage into the main React Native app without entitlements.
        // Returning mocked usage data for the purpose of the intelligence engine.
        
        let usageData: [[String: Any]] = [
            [
                "packageName": "com.burbn.instagram",
                "totalTimeInForeground": 3600000, // 1 hour
                "lastTimeUsed": Date().timeIntervalSince1970 - 1800
            ],
            [
                "packageName": "com.google.chrome.ios",
                "totalTimeInForeground": 1800000, // 30 minutes
                "lastTimeUsed": Date().timeIntervalSince1970 - 7200
            ]
        ]
        
        resolver(usageData)
    }
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        return false
    }
}
