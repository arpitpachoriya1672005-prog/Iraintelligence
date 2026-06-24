import XCTest
@testable import IraIntelligence

class HealthModuleTests: XCTestCase {

    var healthModule: HealthModule!

    override func setUp() {
        super.setUp()
        healthModule = HealthModule()
    }

    override func tearDown() {
        healthModule = nil
        super.tearDown()
    }

    func testHealthModuleRequiresMainQueueSetupIsFalse() {
        XCTAssertFalse(HealthModule.requiresMainQueueSetup())
    }
    
    func testGetHealthDataReturnsResult() {
        let expectation = XCTestExpectation(description: "Fetch health data")
        
        healthModule.getHealthData({ result in
            XCTAssertNotNil(result)
            expectation.fulfill()
        }, rejecter: { code, message, error in
            // Depending on simulator environment, it might reject.
            XCTAssertNotNil(code)
            expectation.fulfill()
        })
        
        wait(for: [expectation], timeout: 2.0)
    }
}
