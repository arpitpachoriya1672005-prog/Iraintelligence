#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(MusicModule, NSObject)

RCT_EXTERN_METHOD(getMusicHistory:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)

@end
