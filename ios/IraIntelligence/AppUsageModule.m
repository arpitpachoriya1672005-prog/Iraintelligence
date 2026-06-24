#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(AppUsageModule, NSObject)

RCT_EXTERN_METHOD(getAppUsageStats:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)

@end
