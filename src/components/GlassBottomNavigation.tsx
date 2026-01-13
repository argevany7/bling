import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Image, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  withRepeat,
  runOnJS,
  Easing,
  interpolate,
  withSequence,
  clamp,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// iOS Liquid Glass Tab Bar
// Based on SwiftUI CustomGlassTabBar with UISegmentedControl + glassEffect(.regular.interactive())
const TAB_BAR_HEIGHT = 55;
const ACTION_BUTTON_SIZE = 55;
const SPACING = 10;
const HORIZONTAL_PADDING = 20;
const TAB_COUNT = 3;

// The selection bubble padding inside the bar
const BUBBLE_PADDING = 4;
const BUBBLE_HEIGHT = TAB_BAR_HEIGHT - (BUBBLE_PADDING * 2);

export type TabName = 'chats' | 'radar' | 'my-blings';

interface GlassBottomNavigationProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
}

const getTabIndex = (tab: TabName): number => {
  'worklet';
  if (tab === 'chats') return 0;
  if (tab === 'radar') return 1;
  if (tab === 'my-blings') return 2;
  return 1;
};

const getTabName = (index: number): TabName => {
  'worklet';
  if (index === 0) return 'chats';
  if (index === 1) return 'radar';
  if (index === 2) return 'my-blings';
  return 'radar';
};

// Spring config matching SwiftUI .smooth(duration: 0.55, extraBounce: 0)
const SMOOTH_SPRING = { damping: 20, stiffness: 180, mass: 1 };
const FAST_SPRING = { damping: 15, stiffness: 400 };

export const GlassBottomNavigation: React.FC<GlassBottomNavigationProps> = ({ activeTab, onTabChange }) => {
  // Calculate dimensions
  const mainBarWidth = SCREEN_WIDTH - (HORIZONTAL_PADDING * 2) - ACTION_BUTTON_SIZE - SPACING;
  const tabWidth = mainBarWidth / TAB_COUNT;
  
  // === SHARED VALUES ===
  // Position of the glass bubble
  const bubbleX = useSharedValue(getTabIndex(activeTab) * tabWidth);
  const isDragging = useSharedValue(false);
  const dragStartX = useSharedValue(0);
  const currentIndex = useSharedValue(getTabIndex(activeTab));
  
  // Interactive press/depth effect (like iOS Liquid Glass)
  const bubbleScale = useSharedValue(1);
  const bubbleDepth = useSharedValue(0); // 0 = normal, 1 = pressed
  const actionButtonScale = useSharedValue(1);

  // Sync when tab changes externally
  useEffect(() => {
    if (!isDragging.value) {
      const targetX = getTabIndex(activeTab) * tabWidth;
      bubbleX.value = withSpring(targetX, SMOOTH_SPRING);
      currentIndex.value = getTabIndex(activeTab);
    }
  }, [activeTab, tabWidth]);

  const handleTabChange = (newTab: TabName) => {
    onTabChange(newTab);
  };

  // ===== MAIN BAR TAP GESTURE =====
  // Tap anywhere on the bar to select that tab
  const barTapGesture = Gesture.Tap()
    .onBegin(() => {
      'worklet';
      bubbleScale.value = withSpring(0.95, FAST_SPRING);
      bubbleDepth.value = withTiming(1, { duration: 100 });
    })
    .onEnd((event) => {
      'worklet';
      // Release effect
      bubbleScale.value = withSpring(1, FAST_SPRING);
      bubbleDepth.value = withTiming(0, { duration: 200 });
      
      // Calculate which tab was tapped
      const tappedIndex = Math.floor(event.x / tabWidth);
      const clampedIndex = Math.max(0, Math.min(TAB_COUNT - 1, tappedIndex));
      
      // Animate bubble to new position
      const targetX = clampedIndex * tabWidth;
      bubbleX.value = withSpring(targetX, SMOOTH_SPRING);
      currentIndex.value = clampedIndex;
      
      runOnJS(handleTabChange)(getTabName(clampedIndex));
    })
    .onFinalize(() => {
      'worklet';
      bubbleScale.value = withSpring(1, FAST_SPRING);
      bubbleDepth.value = withTiming(0, { duration: 200 });
    });

  // ===== BUBBLE DRAG GESTURE =====
  // Drag the bubble itself with your finger (like UISegmentedControl)
  const bubblePanGesture = Gesture.Pan()
    .onStart(() => {
      'worklet';
      isDragging.value = true;
      dragStartX.value = bubbleX.value;
      
      // Press depth effect when grabbing the bubble
      bubbleScale.value = withSpring(0.92, FAST_SPRING);
      bubbleDepth.value = withTiming(1, { duration: 80 });
    })
    .onUpdate((event) => {
      'worklet';
      // Follow the finger exactly
      const newX = dragStartX.value + event.translationX;
      
      // Clamp with rubber band effect at edges
      const minX = 0;
      const maxX = (TAB_COUNT - 1) * tabWidth;
      
      if (newX < minX) {
        // Rubber band left
        bubbleX.value = minX + (newX - minX) * 0.3;
      } else if (newX > maxX) {
        // Rubber band right
        bubbleX.value = maxX + (newX - maxX) * 0.3;
      } else {
        bubbleX.value = newX;
      }
      
      // Update visual current index
      const center = bubbleX.value + (tabWidth / 2);
      currentIndex.value = Math.max(0, Math.min(TAB_COUNT - 1, Math.round(bubbleX.value / tabWidth)));
    })
    .onEnd((event) => {
      'worklet';
      isDragging.value = false;
      
      // Release press effect with bounce
      bubbleScale.value = withSequence(
        withSpring(1.05, { damping: 10, stiffness: 400 }),
        withSpring(1, FAST_SPRING)
      );
      bubbleDepth.value = withTiming(0, { duration: 200 });
      
      // Snap to nearest tab
      let nearestIndex = Math.round(bubbleX.value / tabWidth);
      nearestIndex = Math.max(0, Math.min(TAB_COUNT - 1, nearestIndex));
      
      // Animate to snapped position
      const targetX = nearestIndex * tabWidth;
      bubbleX.value = withSpring(targetX, SMOOTH_SPRING);
      currentIndex.value = nearestIndex;
      
      runOnJS(handleTabChange)(getTabName(nearestIndex));
    });

  // Combine bar tap with bubble drag
  const composedGesture = Gesture.Race(bubblePanGesture, barTapGesture);

  // Action button gesture
  const actionTapGesture = Gesture.Tap()
    .onBegin(() => {
      'worklet';
      actionButtonScale.value = withSpring(0.9, FAST_SPRING);
    })
    .onEnd(() => {
      'worklet';
      actionButtonScale.value = withSpring(1, FAST_SPRING);
    })
    .onFinalize(() => {
      'worklet';
      actionButtonScale.value = withSpring(1, FAST_SPRING);
    });

  // ===== ANIMATED STYLES =====
  
  // Glass bubble style - follows finger with depth effect
  const bubbleStyle = useAnimatedStyle(() => {
    const depth = bubbleDepth.value;
    return {
      transform: [
        { translateX: bubbleX.value + BUBBLE_PADDING },
        { scale: bubbleScale.value },
      ],
      // Depth effect: slightly darker when pressed
      backgroundColor: interpolate(
        depth,
        [0, 1],
        [0.25, 0.35]
      ) as unknown as string,
    };
  });

  // We need to manually set the background color
  const bubbleAnimatedBg = useAnimatedStyle(() => {
    const alpha = interpolate(bubbleDepth.value, [0, 1], [0.25, 0.4]);
    return {
      backgroundColor: `rgba(255, 255, 255, ${alpha})`,
    };
  });

  // Tab opacity based on selection
  const tab0Style = useAnimatedStyle(() => ({
    opacity: withTiming(Math.abs(currentIndex.value - 0) < 0.5 ? 1 : 0.45, { duration: 150 }),
  }));
  const tab1Style = useAnimatedStyle(() => ({
    opacity: withTiming(Math.abs(currentIndex.value - 1) < 0.5 ? 1 : 0.45, { duration: 150 }),
  }));
  const tab2Style = useAnimatedStyle(() => ({
    opacity: withTiming(Math.abs(currentIndex.value - 2) < 0.5 ? 1 : 0.45, { duration: 150 }),
  }));

  const actionButtonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: actionButtonScale.value }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.hStack}>
        
        {/* Main Tab Bar */}
        <View style={[styles.mainBarWrapper, { width: mainBarWidth }]}>
          <GestureDetector gesture={composedGesture}>
            <Animated.View style={styles.glassBarContainer}>
              <BlurView
                intensity={Platform.OS === 'ios' ? 60 : 100}
                tint="dark"
                style={styles.glassBar}
              >
                <View style={styles.glassTint} />
                
                {/* Draggable Glass Bubble - THE KEY ELEMENT */}
                <Animated.View 
                  style={[
                    styles.glassBubble, 
                    { width: tabWidth - (BUBBLE_PADDING * 2) },
                    bubbleStyle,
                    bubbleAnimatedBg,
                  ]}
                >
                  {/* Highlight on top of bubble */}
                  <View style={styles.bubbleHighlight} />
                </Animated.View>

                {/* Tab Labels */}
                <View style={styles.tabsRow}>
                  <Animated.View style={[styles.tabItem, tab0Style]}>
                    <ChatsIcon isActive={activeTab === 'chats'} />
                    <Text style={[styles.tabLabel, activeTab === 'chats' && styles.tabLabelActive]}>Chats</Text>
                  </Animated.View>

                  <Animated.View style={[styles.tabItem, tab1Style]}>
                    <RadarIcon isActive={activeTab === 'radar'} />
                    <Text style={[styles.tabLabel, activeTab === 'radar' && styles.tabLabelActive]}>Radar</Text>
                  </Animated.View>

                  <Animated.View style={[styles.tabItem, tab2Style]}>
                    <BlingsIcon isActive={activeTab === 'my-blings'} />
                    <Text style={[styles.tabLabel, activeTab === 'my-blings' && styles.tabLabelActive]}>Blings</Text>
                  </Animated.View>
                </View>
              </BlurView>
            </Animated.View>
          </GestureDetector>
        </View>

        {/* Action Button */}
        <GestureDetector gesture={actionTapGesture}>
          <Animated.View style={[styles.actionButtonWrapper, actionButtonAnimatedStyle]}>
            <BlurView
              intensity={Platform.OS === 'ios' ? 60 : 100}
              tint="dark"
              style={styles.actionButton}
            >
              <View style={styles.glassTint} />
              <ActionIcon activeTab={activeTab} />
            </BlurView>
          </Animated.View>
        </GestureDetector>

      </View>
    </View>
  );
};

// ===== ICONS =====
const ACTIVE_COLOR = '#A855F7'; // Neon Purple - matches theme
const INACTIVE_COLOR = '#fff';

const ChatsIcon: React.FC<{ isActive: boolean }> = ({ isActive }) => (
  <View style={styles.iconBase}>
    <View style={[styles.chatBubble, { borderColor: isActive ? ACTIVE_COLOR : INACTIVE_COLOR }]} />
  </View>
);

const RadarIcon: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );
  }, []);

  const sweepStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
    opacity: isActive ? 1 : 0,
  }));

  const iconColor = isActive ? ACTIVE_COLOR : INACTIVE_COLOR;

  return (
    <View style={styles.iconBase}>
      <View style={[styles.radarOuter, { borderColor: iconColor }]} />
      <View style={[styles.radarMiddle, { borderColor: iconColor }]} />
      <View style={[styles.radarCenter, { backgroundColor: iconColor }]} />
      <Animated.View style={[styles.radarSweep, { borderColor: isActive ? `${ACTIVE_COLOR}CC` : 'rgba(255,255,255,0.8)' }, sweepStyle]} />
    </View>
  );
};

const BlingsIcon: React.FC<{ isActive: boolean }> = ({ isActive }) => (
  <View style={styles.iconBase}>
    <Image
      source={require('../../assets/logo_white.png')}
      style={[styles.logoIcon, { tintColor: isActive ? ACTIVE_COLOR : INACTIVE_COLOR }]}
      resizeMode="contain"
    />
  </View>
);

// BlurFade effect for action icons (matches SwiftUI blurFade)
const BlurFadeIcon: React.FC<{ isActive: boolean; children: React.ReactNode }> = ({ isActive, children }) => {
  const opacity = useSharedValue(isActive ? 1 : 0);
  const scale = useSharedValue(isActive ? 1 : 0.8);
  
  useEffect(() => {
    opacity.value = withTiming(isActive ? 1 : 0, { duration: 350, easing: Easing.bezier(0.25, 0.1, 0.25, 1) });
    scale.value = withSpring(isActive ? 1 : 0.8, SMOOTH_SPRING);
  }, [isActive]);
  
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));
  
  return (
    <Animated.View style={[styles.actionIconItem, animatedStyle]}>
      {children}
    </Animated.View>
  );
};

const ActionIcon: React.FC<{ activeTab: TabName }> = ({ activeTab }) => (
  <View style={styles.actionIconContainer}>
    <BlurFadeIcon isActive={activeTab === 'chats'}>
      <View style={styles.plusH} />
      <View style={styles.plusV} />
    </BlurFadeIcon>
    
    <BlurFadeIcon isActive={activeTab === 'radar'}>
      <View style={styles.waveOuter} />
      <View style={styles.waveMiddle} />
      <View style={styles.waveInner} />
    </BlurFadeIcon>
    
    <BlurFadeIcon isActive={activeTab === 'my-blings'}>
      <View style={styles.heartLeft} />
      <View style={styles.heartRight} />
      <View style={styles.heartBottom} />
    </BlurFadeIcon>
  </View>
);

// ===== STYLES =====

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingBottom: 34,
  },
  hStack: {
    flexDirection: 'row',
    height: TAB_BAR_HEIGHT,
    gap: SPACING,
  },
  mainBarWrapper: {
    height: TAB_BAR_HEIGHT,
    borderRadius: TAB_BAR_HEIGHT / 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 15,
  },
  glassBarContainer: {
    flex: 1,
  },
  glassBar: {
    flex: 1,
    borderRadius: TAB_BAR_HEIGHT / 2,
    overflow: 'hidden',
  },
  glassTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: TAB_BAR_HEIGHT / 2,
  },
  // The draggable glass bubble
  glassBubble: {
    position: 'absolute',
    top: BUBBLE_PADDING,
    height: BUBBLE_HEIGHT,
    borderRadius: BUBBLE_HEIGHT / 2,
    backgroundColor: 'rgba(255,255,255,0.25)',
    // Glass border
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    overflow: 'hidden',
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  bubbleHighlight: {
    position: 'absolute',
    top: 0,
    left: '10%',
    right: '10%',
    height: '45%',
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  tabsRow: {
    flexDirection: 'row',
    flex: 1,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#fff',
  },
  tabLabelActive: {
    color: '#A855F7',
  },
  iconBase: {
    width: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatBubble: {
    width: 18,
    height: 14,
    borderWidth: 1.5,
    borderColor: '#fff',
    borderRadius: 7,
    borderBottomLeftRadius: 2,
  },
  radarOuter: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#fff',
    borderRadius: 10,
  },
  radarMiddle: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderWidth: 1.5,
    borderColor: '#fff',
    borderRadius: 6,
  },
  radarCenter: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#fff',
  },
  radarSweep: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: 'rgba(255,255,255,0.8)',
    borderTopRightRadius: 10,
    top: 1,
    right: 1,
  },
  logoIcon: {
    width: 20,
    height: 20,
  },
  actionButtonWrapper: {
    width: ACTION_BUTTON_SIZE,
    height: ACTION_BUTTON_SIZE,
    borderRadius: ACTION_BUTTON_SIZE / 2,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 15,
  },
  actionButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: ACTION_BUTTON_SIZE / 2,
    overflow: 'hidden',
  },
  actionIconContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionIconItem: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusH: {
    position: 'absolute',
    width: 18,
    height: 2.5,
    backgroundColor: '#fff',
    borderRadius: 1.25,
  },
  plusV: {
    position: 'absolute',
    width: 2.5,
    height: 18,
    backgroundColor: '#fff',
    borderRadius: 1.25,
  },
  waveOuter: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 10,
    opacity: 0.5,
  },
  waveMiddle: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 7,
    opacity: 0.7,
  },
  waveInner: {
    width: 6,
    height: 6,
    backgroundColor: '#fff',
    borderRadius: 3,
  },
  heartLeft: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 10,
    height: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  heartRight: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 10,
    height: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  heartBottom: {
    position: 'absolute',
    bottom: 0,
    width: 14,
    height: 14,
    backgroundColor: '#fff',
    transform: [{ rotate: '45deg' }],
  },
});
