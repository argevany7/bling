/**
 * AdaptiveGlassTabBar
 * 
 * Automatically uses native iOS 26 Liquid Glass when available,
 * falls back to JavaScript implementation otherwise.
 */

import React, { useEffect } from 'react';
import { Platform, UIManager } from 'react-native';
import { GlassBottomNavigation, TabName } from './GlassBottomNavigation';
import { LiquidGlassTabBar, isLiquidGlassAvailable } from './LiquidGlassTabBar';

interface AdaptiveGlassTabBarProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
  onActionPress?: () => void;
}

/**
 * Adaptive tab bar that uses native iOS 26 Liquid Glass when available
 */
export const AdaptiveGlassTabBar: React.FC<AdaptiveGlassTabBarProps> = ({
  activeTab,
  onTabChange,
  onActionPress,
}) => {
  // Check if we should use native Liquid Glass
  const useNative = Platform.OS === 'ios' && isLiquidGlassAvailable();

  // Debug: Log native module availability
  useEffect(() => {
    console.log('🔍 Platform:', Platform.OS);
    console.log('🔍 isLiquidGlassAvailable:', isLiquidGlassAvailable());
    console.log('🔍 UIManager config:', UIManager.getViewManagerConfig?.('LiquidGlassTabBar'));
    console.log('🔍 useNative:', useNative);
  }, []);

  if (useNative) {
    return (
      <LiquidGlassTabBar
        activeTab={activeTab}
        onTabChange={onTabChange}
        onActionPress={onActionPress}
      />
    );
  }

  // Fallback to JavaScript implementation
  return (
    <GlassBottomNavigation
      activeTab={activeTab}
      onTabChange={onTabChange}
    />
  );
};

export type { TabName };
export default AdaptiveGlassTabBar;

