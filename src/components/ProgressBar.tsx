import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';

interface ProgressBarProps {
  progress: number; // Target progress percentage (0-100)
}

export const ProgressBar = ({ progress: targetProgress }: ProgressBarProps) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(targetProgress, { 
      duration: 1000, 
      easing: Easing.out(Easing.exp) 
    });
  }, [targetProgress]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  return (
    <View style={styles.progressContainer}>
      <View style={styles.track} />
      <Animated.View style={[styles.fill, progressStyle]}>
        <LinearGradient
          colors={[THEME.colors.primary, THEME.colors.accent]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  progressContainer: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    marginBottom: THEME.spacing.xl,
    width: '100%', // Ensure it takes full width of its container
    overflow: 'hidden',
  },
  track: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
  },
});





