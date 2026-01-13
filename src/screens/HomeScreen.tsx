import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, BackHandler } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeIn,
  FadeOut,
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  withSpring,
  useAnimatedRef,
  runOnJS,
  useAnimatedScrollHandler
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { THEME } from '../theme';
import { AdaptiveGlassTabBar, TabName } from '../components/AdaptiveGlassTabBar';
import RadarScreen from './RadarScreen';
import InboxScreen from './InboxScreen';
import SettingsScreen from './SettingsScreen';
import NotificationsScreen from './NotificationsScreen';
import ProfileEditScreen from './ProfileEditScreen';
import MyBlingsScreen from './MyBlingsScreen';
import { MOCK_USERS, User } from '../data/mockUsers';


import { Ionicons } from '@expo/vector-icons';


const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface HomeScreenProps {
  onLogout?: () => void;
}

export default function HomeScreen({ onLogout }: HomeScreenProps) {
  const [activeTab, setActiveTab] = useState<TabName>('radar');
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [isRadarProfileOpen, setIsRadarProfileOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false); // Separate state for chat (only affects bottom bar)
  const [showSettings, setShowSettings] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isSettingsClosing, setIsSettingsClosing] = useState(false);
  const [isNotificationsClosing, setIsNotificationsClosing] = useState(false);
  const [radarViewMode, setRadarViewMode] = useState<'list' | 'radar'>('list');
  const [isVisible, setIsVisible] = useState(true); // Visibility toggle state

  // Animation values
  const expansionProgress = useSharedValue(0);
  const matchOpenProgress = useSharedValue(0);
  const chatOpenProgress = useSharedValue(0); // Separate animation for chat (bottom bar only)
  const settingsOpenProgress = useSharedValue(0);
  const notificationsOpenProgress = useSharedValue(0);

  // Drag values for swipe to close
  const settingsDragY = useSharedValue(0);
  const notificationsDragY = useSharedValue(0);

  // Icon specific animations
  const settingsRotation = useSharedValue(0);
  const notificationShake = useSharedValue(0);

  // Scroll position for top bar animation
  const scrollX = useSharedValue(SCREEN_WIDTH); // Start at center (Radar)

  const handleUpdateStatus = (id: string, status: 'none' | 'blinged' | 'matched') => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u));
  };

  const myBlings = users.filter(u => u.status === 'blinged' || u.status === 'matched');
  const matchedUsers = users.filter(u => u.status === 'matched');

  // Close functions with animation
  const closeSettings = () => {
    setIsSettingsClosing(true);
    settingsOpenProgress.value = withTiming(0, { duration: 400 }, () => {
      runOnJS(setShowSettings)(false);
      runOnJS(setIsSettingsClosing)(false);
    });
    settingsRotation.value = withTiming(0, { duration: 400 });
    settingsDragY.value = withTiming(0);
  };

  const closeNotifications = () => {
    setIsNotificationsClosing(true);
    notificationsOpenProgress.value = withTiming(0, { duration: 400 }, () => {
      runOnJS(setShowNotifications)(false);
      runOnJS(setIsNotificationsClosing)(false);
    });
    notificationShake.value = withTiming(0);
    notificationsDragY.value = withTiming(0);
  };

  useEffect(() => {
    if (showSettings && !isSettingsClosing) {
      settingsOpenProgress.value = withTiming(1, { duration: 500 }); // Slower for expansion effect
      settingsRotation.value = withTiming(90, { duration: 500 });
      settingsDragY.value = 0; // Reset drag
    }
  }, [showSettings, isSettingsClosing]);

  useEffect(() => {
    if (showNotifications && !isNotificationsClosing) {
      notificationsOpenProgress.value = withTiming(1, { duration: 500 });
      // Shake animation
      notificationShake.value = withSpring(1, { damping: 5, stiffness: 200 });
      notificationsDragY.value = 0; // Reset drag
    }
  }, [showNotifications, isNotificationsClosing]);

  useEffect(() => {
    expansionProgress.value = withTiming(showProfileEdit ? 1 : 0, {
      duration: 350,
    });
  }, [showProfileEdit]);

  useEffect(() => {
    matchOpenProgress.value = withTiming(isRadarProfileOpen ? 1 : 0, {
      duration: 300,
    });
  }, [isRadarProfileOpen]);

  useEffect(() => {
    chatOpenProgress.value = withTiming(isChatOpen ? 1 : 0, {
      duration: 300,
    });
  }, [isChatOpen]);

  // Tab Bar Animation
  const bottomBarTranslateY = useAnimatedStyle(() => {
    const editTranslate = interpolate(expansionProgress.value, [0, 1], [0, 200]);
    const matchTranslate = interpolate(matchOpenProgress.value, [0, 1], [0, 200]);
    const chatTranslate = interpolate(chatOpenProgress.value, [0, 1], [0, 200]);

    // Use the larger translation (if any is active, bar is hidden)
    return {
      transform: [
        {
          translateY: Math.max(editTranslate, matchTranslate, chatTranslate)
        }
      ],
      opacity: interpolate(Math.max(expansionProgress.value, matchOpenProgress.value, chatOpenProgress.value), [0, 0.5], [1, 0]),
    };
  });

  // Visibility Button Animation - slides down when navigating away from radar (front page)
  const visibilityButtonAnimatedStyle = useAnimatedStyle(() => {
    const editTranslate = interpolate(expansionProgress.value, [0, 1], [0, 200]);
    const matchTranslate = interpolate(matchOpenProgress.value, [0, 1], [0, 200]);

    // Calculate distance from center (Radar screen at SCREEN_WIDTH)
    const distanceFromCenter = Math.abs(scrollX.value - SCREEN_WIDTH);
    const scrollProgress = Math.min(distanceFromCenter / SCREEN_WIDTH, 1);

    // Slide down based on scroll (from 0 to 150 - completely off screen)
    const scrollTranslateY = interpolate(scrollProgress, [0, 0.3, 0.6], [0, 80, 150]);
    const scrollOpacity = interpolate(scrollProgress, [0, 0.2, 0.5], [1, 0.5, 0]);

    // Combine with profile edit and match translations
    const baseTranslateY = Math.max(editTranslate, matchTranslate);
    const finalTranslateY = baseTranslateY + scrollTranslateY;

    const baseOpacity = interpolate(Math.max(expansionProgress.value, matchOpenProgress.value), [0, 0.5], [1, 0]);
    const finalOpacity = Math.min(baseOpacity, scrollOpacity);

    return {
      transform: [
        { translateY: finalTranslateY }
      ],
      opacity: finalOpacity,
    };
  });


  // Top Buttons Animation - now includes scroll-based slide up/down
  const topButtonsAnimatedStyle = useAnimatedStyle(() => {
    const matchTranslateY = interpolate(matchOpenProgress.value, [0, 1], [0, -100]);
    const editTranslateY = interpolate(expansionProgress.value, [0, 1], [0, -100]);

    // Calculate distance from center (Radar screen at SCREEN_WIDTH)
    // When at center (SCREEN_WIDTH), offset = 0
    // When swiping left to inbox (0), offset = SCREEN_WIDTH
    // When swiping right to my-blings (SCREEN_WIDTH * 2), offset = SCREEN_WIDTH
    const distanceFromCenter = Math.abs(scrollX.value - SCREEN_WIDTH);
    // Normalize to 0-1 range (0 = at center, 1 = fully on another screen)
    const scrollProgress = Math.min(distanceFromCenter / SCREEN_WIDTH, 1);

    // Slide up based on scroll (from 0 to -120)
    const scrollTranslateY = interpolate(scrollProgress, [0, 0.5, 1], [0, -80, -120]);
    const scrollOpacity = interpolate(scrollProgress, [0, 0.3, 0.6], [1, 0.5, 0]);

    // Also hide buttons when settings or notifications are fully open to prevent clicking through
    const hideVal = Math.max(matchOpenProgress.value, expansionProgress.value);

    // Combine all translations
    const baseTranslateY = Math.min(matchTranslateY, editTranslateY);
    const finalTranslateY = hideVal > 0 ? baseTranslateY : baseTranslateY + scrollTranslateY;

    return {
      transform: [
        { translateY: finalTranslateY }
      ],
      opacity: hideVal > 0 ? interpolate(hideVal, [0, 0.5], [1, 0]) : scrollOpacity,
      pointerEvents: hideVal > 0.1 || settingsOpenProgress.value > 0.1 || notificationsOpenProgress.value > 0.1 ? 'none' : 'box-none',
    };
  });

  // Settings Button Animation (Spin)
  const settingsIconStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { rotate: `${settingsRotation.value}deg` }
      ]
    };
  });

  // Notification Button Animation (Shake)
  const notificationIconStyle = useAnimatedStyle(() => {
    // Shake using rotation
    // value goes 0 -> 1 with spring
    // Map 0-1 to a shake pattern?
    // simple shake: 0 -> -15 -> 15 -> -10 -> 10 -> 0
    // We can use the spring value to drive a sine wave?
    // Or just map the spring value if it oscillates. 
    // With spring(1), it just goes to 1.
    // Let's use a "shake" shared value that goes 0->1->0 via sequence?
    // Or just interpolate a single 0-1 value to `sin(value * PI * 4) * 15`?
    const shake = Math.sin(notificationShake.value * Math.PI * 6) * 15 * (1 - notificationShake.value); // Decay
    // Actually notificationShake.value is going to 1 with spring.
    // Ideally we'd trigger a sequence.
    // simple approach: interpolate the transition 0->1 into a wiggle.

    const rotate = interpolate(notificationShake.value, [0, 0.2, 0.4, 0.6, 0.8, 1], [0, -15, 15, -10, 10, 0]);
    return {
      transform: [{ rotate: `${rotate}deg` }]
    };
  });

  const BUTTON_SIZE = 50;
  // Calculate exact positions based on styles
  const SETTINGS_LEFT = 10 + (SCREEN_WIDTH * 0.2 - 50) / 2;
  const NOTIF_LEFT = SCREEN_WIDTH - 10 - 50 - (SCREEN_WIDTH * 0.2 - 50) / 2; // From right
  const BUTTON_TOP = 65;

  // Center points
  const SETTINGS_CX = SETTINGS_LEFT + BUTTON_SIZE / 2;
  const SETTINGS_CY = BUTTON_TOP + BUTTON_SIZE / 2;
  const NOTIF_CX = NOTIF_LEFT + BUTTON_SIZE / 2;
  const NOTIF_CY = BUTTON_TOP + BUTTON_SIZE / 2;

  const SCREEN_CX = SCREEN_WIDTH / 2;
  const SCREEN_CY = SCREEN_HEIGHT / 2;

  // Gestures
  const settingsGesture = Gesture.Pan()
    .onChange((e) => {
      if (e.translationY > 0) {
        settingsDragY.value = e.translationY;
      }
    })
    .onEnd((e) => {
      // Dismiss if dragged down significantly
      if (e.translationY > 100) {
        runOnJS(closeSettings)();
      } else {
        settingsDragY.value = withSpring(0);
      }
    });

  const notificationsGesture = Gesture.Pan()
    .onChange((e) => {
      if (e.translationY > 0) {
        notificationsDragY.value = e.translationY;
      }
    })
    .onEnd((e) => {
      if (e.translationY > 100) {
        runOnJS(closeNotifications)();
      } else {
        notificationsDragY.value = withSpring(0);
      }
    });

  const settingsScreenStyle = useAnimatedStyle(() => {
    if (settingsOpenProgress.value === 0 && !showSettings) return { display: 'none' };

    return {
      display: 'flex',
      position: 'absolute',
      // Start from bottom (100%) and move to 5%
      top: interpolate(settingsOpenProgress.value, [0, 1], [SCREEN_HEIGHT, SCREEN_HEIGHT * 0.05]),
      left: 0,
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT * 0.95, // 95% of screen
      transform: [
        { translateY: settingsDragY.value },
      ],
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      opacity: 1, // Keep visible, controlled by position
      overflow: 'hidden',
      zIndex: 200,
    };
  });

  const notificationsScreenStyle = useAnimatedStyle(() => {
    if (notificationsOpenProgress.value === 0 && !showNotifications) return { display: 'none' };

    return {
      display: 'flex',
      position: 'absolute',
      // Start from bottom and move to 5%
      top: interpolate(notificationsOpenProgress.value, [0, 1], [SCREEN_HEIGHT, SCREEN_HEIGHT * 0.05]),
      left: 0,
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT * 0.95, // 95% of screen
      transform: [
        { translateY: notificationsDragY.value },
      ],
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      // Fade in quickly at the start to prevent visual glitch with underlying buttons
      opacity: interpolate(notificationsOpenProgress.value, [0, 0.1], [0, 1], Extrapolation.CLAMP),
      overflow: 'hidden',
      zIndex: 200,
    };
  });


  // Profile Container Animation
  const profileAnimatedStyle = useAnimatedStyle(() => {
    // Scroll-based animation for when swiping to other screens
    const distanceFromCenter = Math.abs(scrollX.value - SCREEN_WIDTH);
    const scrollProgress = Math.min(distanceFromCenter / SCREEN_WIDTH, 1);

    // Slide up from 60 to -60 (off screen) based on scroll
    const scrollTopOffset = interpolate(scrollProgress, [0, 0.5, 1], [0, -80, -120]);
    const scrollOpacity = interpolate(scrollProgress, [0, 0.3, 0.6], [1, 0.5, 0]);

    // Base top position (60 when collapsed, 0 when expanded)
    const baseTop = interpolate(expansionProgress.value, [0, 1], [60, 0]);
    // Apply scroll offset only when not expanding
    const finalTop = expansionProgress.value > 0 ? baseTop : baseTop + scrollTopOffset;

    const height = interpolate(expansionProgress.value, [0, 1], [60, SCREEN_HEIGHT]);
    // Width: 45% when collapsed, 100% when expanded
    const width = interpolate(expansionProgress.value, [0, 1], [SCREEN_WIDTH * 0.45, SCREEN_WIDTH]);
    // Left: 10px when collapsed, 0 when expanded
    const left = interpolate(expansionProgress.value, [0, 1], [10, 0]);

    // If Radar Match is open, we fade out/slide up the top profile button
    const hideProgress = matchOpenProgress.value;
    const hideOpacity = interpolate(hideProgress, [0, 0.3], [1, 0]);
    const hideTopOffset = interpolate(hideProgress, [0, 1], [0, -100]);

    // Combine scroll and hide animations for opacity
    const finalOpacity = expansionProgress.value > 0 ? 1 : (hideProgress > 0 ? hideOpacity : scrollOpacity);

    // Apply hide offset if match is open
    const topWithHide = hideProgress > 0 ? finalTop + hideTopOffset : finalTop;

    return {
      top: topWithHide,
      height,
      width,
      left,
      borderRadius: interpolate(expansionProgress.value, [0, 1], [30, 0]),
      opacity: finalOpacity,
      transform: [
        { translateX: 0 }
      ]
    };
  });


  // Content Opacity (Hide mini profile content when expanded)
  const miniProfileContentStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(expansionProgress.value, [0, 0.2], [1, 0]),
      transform: [{ scale: interpolate(expansionProgress.value, [0, 0.2], [1, 0.9]) }]
    };
  });

  // Edit Screen Opacity (Show when expanded)
  const editScreenStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(expansionProgress.value, [0.3, 1], [0, 1]),
      transform: [{ scale: interpolate(expansionProgress.value, [0.3, 1], [0.95, 1]) }],
      zIndex: showProfileEdit ? 10 : -1,
      pointerEvents: showProfileEdit ? 'auto' : 'none',
    };
  });

  // Mock user data
  const userData = {
    name: 'John Doe',
    age: '24',
    profilePic: 'https://i.pravatar.cc/150?img=12',
  };


  // ScrollView Ref matching the reanimated version
  const scrollViewRef = useAnimatedRef<Animated.ScrollView>();

  // Sync tab change to scroll
  useEffect(() => {
    if (activeTab === 'radar') {
      scrollViewRef.current?.scrollTo({ x: SCREEN_WIDTH, animated: true });
    } else if (activeTab === 'chats') {
      scrollViewRef.current?.scrollTo({ x: 0, animated: true });
    } else if (activeTab === 'my-blings') {
      scrollViewRef.current?.scrollTo({ x: SCREEN_WIDTH * 2, animated: true });
    }
  }, [activeTab]);

  const onMomentumScrollEnd = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    if (offsetX < SCREEN_WIDTH * 0.5) {
      setActiveTab('chats');
    } else if (offsetX < SCREEN_WIDTH * 1.5) {
      setActiveTab('radar');
    } else {
      setActiveTab('my-blings');
    }
  };

  // Animated scroll handler for top bar animation
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  return (
    <View style={styles.container}>
      {/* Main Content Layer - Swipeable ScrollView */}
      <Animated.ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onScroll={scrollHandler}
        onMomentumScrollEnd={onMomentumScrollEnd}
        scrollEventThrottle={16}
        style={styles.content}
        contentContainerStyle={{ width: SCREEN_WIDTH * 3 }}
        contentOffset={{ x: SCREEN_WIDTH, y: 0 }} // Start at Radar (middle)
      >
        <View style={{ width: SCREEN_WIDTH, height: '100%' }}>
          <InboxScreen
            matchedUsers={matchedUsers}
            onProfileOpen={() => setIsChatOpen(true)}
            onProfileClose={() => setIsChatOpen(false)}
          />
        </View>
        <View style={{ width: SCREEN_WIDTH, height: '100%' }}>
          <RadarScreen
            users={users}
            onUpdateStatus={handleUpdateStatus}
            onProfileOpen={() => setIsRadarProfileOpen(true)}
            onProfileClose={() => setIsRadarProfileOpen(false)}
            viewMode={radarViewMode}
          />
        </View>
        <View style={{ width: SCREEN_WIDTH, height: '100%' }}>
          <MyBlingsScreen
            users={users}
            onUpdateStatus={handleUpdateStatus}
            onProfileOpen={() => setIsRadarProfileOpen(true)}
            onProfileClose={() => setIsRadarProfileOpen(false)}
          />
        </View>
      </Animated.ScrollView>

      {/* Profile Layer */}
      <View style={styles.profileLayerContainer} pointerEvents="box-none">
        {/* Expanded State: Profile Edit Screen */}
        <Animated.View style={[styles.profileContainerWrapper, profileAnimatedStyle]}>
          <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />

          <TouchableOpacity
            style={styles.touchableArea}
            onPress={() => setShowProfileEdit(true)}
            activeOpacity={0.9}
            disabled={showProfileEdit}
          >
            <Animated.View style={[styles.miniProfileContent, miniProfileContentStyle]}>
              <View style={styles.profilePicContainer}>
                <Image source={{ uri: userData.profilePic }} style={styles.miniProfilePic} />
              </View>
              <Text style={styles.miniProfileName}>{userData.name}, {userData.age}</Text>
              <View style={{ flex: 1 }} />
            </Animated.View>
          </TouchableOpacity>

          <Animated.View style={[styles.fsProfileContent, editScreenStyle]}>
            {showProfileEdit && (
              <ProfileEditScreen onBack={() => setShowProfileEdit(false)} />
            )}
          </Animated.View>
        </Animated.View>

        {/* Top Bar - 3 Buttons on Right */}
        {!showProfileEdit && (
          <Animated.View style={[styles.topButtonsContainer, topButtonsAnimatedStyle]}>
            {/* Spacer to push buttons to right */}
            <View style={{ flex: 1 }} pointerEvents="none" />

            {/* Radar Button - Toggle list/radar view */}
            <TouchableOpacity style={styles.circleButton} onPress={() => {
              // First scroll to radar screen if not there
              scrollViewRef.current?.scrollTo({ x: SCREEN_WIDTH, animated: true });
              setActiveTab('radar');
              // Toggle view mode
              setRadarViewMode(prev => prev === 'list' ? 'radar' : 'list');
            }}>
              <BlurView intensity={40} tint="dark" style={styles.circleButtonBlur}>
                <Ionicons
                  name={radarViewMode === 'list' ? 'radio-outline' : 'list-outline'}
                  size={24}
                  color="white"
                />
              </BlurView>
            </TouchableOpacity>

            {/* Settings Button */}
            <TouchableOpacity style={styles.circleButton} onPress={() => setShowSettings(true)}>
              <BlurView intensity={40} tint="dark" style={styles.circleButtonBlur}>
                <Animated.View style={settingsIconStyle}>
                  <Ionicons name="settings-sharp" size={24} color="white" />
                </Animated.View>
              </BlurView>
            </TouchableOpacity>

            {/* Notification Button */}
            <TouchableOpacity style={styles.circleButton} onPress={() => setShowNotifications(true)}>
              <BlurView intensity={40} tint="dark" style={styles.circleButtonBlur}>
                <Animated.View style={notificationIconStyle}>
                  <Ionicons name="notifications" size={24} color="white" />
                </Animated.View>
                <View style={styles.notificationDot} />
              </BlurView>
            </TouchableOpacity>
          </Animated.View>
        )}
      </View>

      {/* Settings Screen Overlay */}
      {(showSettings || isSettingsClosing) && (
        <GestureDetector gesture={settingsGesture}>
          <Animated.View style={[settingsScreenStyle]}>
            <SettingsScreen onClose={closeSettings} />
          </Animated.View>
        </GestureDetector>
      )}

      {/* Notifications Screen Overlay */}
      {(showNotifications || isNotificationsClosing) && (
        <GestureDetector gesture={notificationsGesture}>
          <Animated.View style={[notificationsScreenStyle]}>
            <NotificationsScreen onClose={closeNotifications} />
          </Animated.View>
        </GestureDetector>
      )}

      {/* Visibility Toggle Button - Above Bottom Navigation, only shows on radar (front) page */}
      <Animated.View style={[styles.visibilityButtonContainer, visibilityButtonAnimatedStyle]}>
        <TouchableOpacity
          style={styles.visibilityButton}
          onPress={() => setIsVisible(prev => !prev)}
          activeOpacity={0.8}
        >
          <BlurView intensity={40} tint="dark" style={styles.visibilityButtonBlur}>
            <Ionicons
              name={isVisible ? 'eye' : 'eye-off'}
              size={26}
              color="white"
            />
            <Text style={styles.visibilityText}>
              {isVisible ? 'Visible' : 'Hidden'}
            </Text>
          </BlurView>
        </TouchableOpacity>
      </Animated.View>

      {/* Bottom Navigation */}
      <Animated.View style={[styles.bottomBarContainer, bottomBarTranslateY]}>
        <AdaptiveGlassTabBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#000', // Removed to show global background
  },
  content: {
    flex: 1,
    zIndex: 0,
  },
  profileLayerContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    // alignItems: 'center', // Removed to allow manual positioning with left/width
  },
  topBlurBar: {
    position: 'absolute',
    top: 50,
    left: 10,
    right: 10,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    backgroundColor: 'rgba(30,30,30,0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    zIndex: 85,
  },
  topButtonsContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    zIndex: 95,
    pointerEvents: 'box-none',
    backgroundColor: 'transparent',
  },
  circleButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 12,
    // Shadow for buttons
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  circleButtonBlur: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  profileButtonPic: {
    width: '100%',
    height: '100%',
    borderRadius: 25,
  },
  notificationDot: {
    position: 'absolute',
    top: 12,
    right: 14,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
  },
  profileContainerWrapper: {
    position: 'absolute',
    zIndex: 90,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  touchableArea: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  miniProfileContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    height: '100%',
    width: '100%',
  },
  profilePicContainer: {
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 5,
    marginRight: 15,
  },
  miniProfilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: THEME.colors.glassBorder,
  },
  miniProfileName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: 'white',
  },
  fsProfileContent: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
    paddingTop: 0, // ProfileEditScreen handles its own padding
  },
  bottomBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 90,
  },
  visibilityButtonContainer: {
    position: 'absolute',
    bottom: 100, // Above bottom navigation
    alignSelf: 'center',
    zIndex: 89,
  },
  visibilityButton: {
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: THEME.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  visibilityButtonBlur: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    gap: 8,
  },
  visibilityText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: 'white',
  },
  scrollView: {
    flex: 1,
  },
});

