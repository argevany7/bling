//
//  LiquidGlassTabBarViewManager.m
//  bling
//
//  Objective-C bridge for React Native
//

#import <React/RCTViewManager.h>

@interface RCT_EXTERN_MODULE(LiquidGlassTabBarViewManager, RCTViewManager)

RCT_EXPORT_VIEW_PROPERTY(activeTabIndex, int)
RCT_EXPORT_VIEW_PROPERTY(onTabChange, RCTDirectEventBlock)
RCT_EXPORT_VIEW_PROPERTY(onActionPress, RCTDirectEventBlock)

@end
