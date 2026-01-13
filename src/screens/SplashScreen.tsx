import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Image } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSequence, 
  withRepeat,
  Easing, 
  runOnJS 
} from 'react-native-reanimated';
import { THEME } from '../theme';

const { width } = Dimensions.get('window');

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.95);

  useEffect(() => {
    // 1. Fade in
    opacity.value = withTiming(1, { duration: 800 });

    // 2. Continuous beating pulse
    scale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 600, easing: Easing.out(Easing.cubic) }),
        withTiming(1.00, { duration: 600, easing: Easing.in(Easing.cubic) })
      ),
      -1, // infinite repeats
      false
    );

    // 3. Finish after some time
    const timeout = setTimeout(() => {
      onFinish();
    }, 2500);

    return () => clearTimeout(timeout);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, animatedStyle]}>
        <Image 
          source={require('../../assets/logo_white.png')} 
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.tagline}>REAL CONNECTIONS</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // Background is transparent because the global Background component is behind it
    backgroundColor: 'transparent', 
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 120,
    marginBottom: 20,
  },
  tagline: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: '#FFFFFF',
    letterSpacing: 4,
    marginTop: 12,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(255, 255, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    opacity: 0.9,
  },
});
