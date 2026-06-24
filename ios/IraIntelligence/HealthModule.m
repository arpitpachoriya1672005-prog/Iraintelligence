#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(HealthModule, NSObject)

RCT_EXTERN_METHOD(getHealthData:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)

@end
