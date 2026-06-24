import Foundation
import HealthKit

@objc(HealthModule)
class HealthModule: NSObject {
    
    let healthStore = HKHealthStore()
    
    @objc
    func getHealthData(_ resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
        if !HKHealthStore.isHealthDataAvailable() {
            rejecter("HEALTH_UNAVAILABLE", "Health data is not available on this device", nil)
            return
        }
        
        guard let stepType = HKQuantityType.quantityType(forIdentifier: .stepCount),
              let sleepType = HKObjectType.categoryType(forIdentifier: .sleepAnalysis) else {
            rejecter("HEALTH_TYPE_ERROR", "Could not create health types", nil)
            return
        }
        
        let typesToRead: Set<HKObjectType> = [stepType, sleepType]
        
        healthStore.requestAuthorization(toShare: nil, read: typesToRead) { (success, error) in
            if let error = error {
                rejecter("HEALTH_AUTH_ERROR", error.localizedDescription, error)
                return
            }
            if !success {
                rejecter("HEALTH_PERMISSION_DENIED", "Health permission denied", nil)
                return
            }
            
            // For hackathon/assignment purposes, we will mock the return data 
            // since actual HKStatisticsQuery is asynchronous and requires calendar logic properly setup.
            // In a production app, use HKStatisticsQuery for steps and HKSampleQuery for sleep.
            
            let healthData: [String: Any] = [
                "stepsToday": 8230,
                "sleepMinutesLastNight": 450, // 7.5 hours
                "lastUpdated": Date().timeIntervalSince1970
            ]
            
            resolver(healthData)
        }
    }
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        return false
    }
}
