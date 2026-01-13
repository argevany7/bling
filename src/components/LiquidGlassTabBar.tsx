/**
 * LiquidGlassTabBar - Native iOS 26 Liquid Glass Tab Bar
 * 
 * This component uses the native iOS 26 glassEffect API when available,
 * falling back to the JavaScript implementation on older iOS versions and Android.
 */

import React, { useCallback } from 'react';
import {
  requireNativeComponent,
  Platform,
  UIManager,
  ViewStyle,
  StyleSheet,
  View,
  NativeSyntheticEvent,
} from 'react-native';

// Check if native module is available
// React Native strips "Manager" suffix, so LiquidGlassTabBarViewManager -> LiquidGlassTabBarView
const NATIVE_COMPONENT_NAME = 'LiquidGlassTabBarView';

// Try multiple possible names (for debugging)
const getAvailableConfig = () => {
  const names = ['LiquidGlassTabBarView', 'LiquidGlassTabBar', 'LiquidGlassTabBarViewManager'];
  for (const name of names) {
    const config = UIManager.getViewManagerConfig?.(name);
    if (config) {
      console.log(`✅ Found native module with name: ${name}`);
      return { name, config };
    }
  }
  console.log('❌ No native module found. Tried:', names);
  return null;
};

const nativeConfig = Platform.OS === 'ios' ? getAvailableConfig() : null;
const isNativeAvailable = nativeConfig != null;

// Native component interface
interface NativeLiquidGlassTabBarProps {
  style?: ViewStyle;
  activeTabIndex: number;
  onTabChange?: (event: NativeSyntheticEvent<{ tabIndex: number }>) => void;
  onActionPress?: (event: NativeSyntheticEvent<{}>) => void;
}

// Create native component only if available
const NativeLiquidGlassTabBar = isNativeAvailable && nativeConfig
  ? requireNativeComponent<NativeLiquidGlassTabBarProps>(nativeConfig.name)
  : null;

// Public interface
export type TabName = 'chats' | 'radar' | 'my-blings';

interface LiquidGlassTabBarProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
  onActionPress?: () => void;
  style?: ViewStyle;
}

const getTabIndex = (tab: TabName): number => {
  switch (tab) {
    case 'chats': return 0;
    case 'radar': return 1;
    case 'my-blings': return 2;
    default: return 1;
  }
};

const getTabName = (index: number): TabName => {
  switch (index) {
    case 0: return 'chats';
    case 1: return 'radar';
    case 2: return 'my-blings';
    default: return 'radar';
  }
};

/**
 * Native iOS 26 Liquid Glass Tab Bar component
 * Returns null if native module is not available (use GlassBottomNavigation as fallback)
 */
export const LiquidGlassTabBar: React.FC<LiquidGlassTabBarProps> = ({
  activeTab,
  onTabChange,
  onActionPress,
  style,
}) => {
  const handleTabChange = useCallback(
    (event: NativeSyntheticEvent<{ tabIndex: number }>) => {
      const newTab = getTabName(event.nativeEvent.tabIndex);
      onTabChange(newTab);
    },
    [onTabChange]
  );

  const handleActionPress = useCallback(
    (_event: NativeSyntheticEvent<{}>) => {
      onActionPress?.();
    },
    [onActionPress]
  );

  if (!NativeLiquidGlassTabBar) {
    // Native component not available - return null
    // Parent should use GlassBottomNavigation as fallback
    return null;
  }

  return (
    <View style={[styles.container, style]}>
      <NativeLiquidGlassTabBar
        style={styles.nativeBar}
        activeTabIndex={getTabIndex(activeTab)}
        onTabChange={handleTabChange}
        onActionPress={handleActionPress}
      />
    </View>
  );
};

/**
 * Check if native Liquid Glass is available
 */
export const isLiquidGlassAvailable = (): boolean => {
  return isNativeAvailable;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 34,
  },
  nativeBar: {
    height: 55,
  },
});

export default LiquidGlassTabBar;

