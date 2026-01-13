import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { FadeInUp, ZoomIn, useSharedValue, useAnimatedStyle, withTiming, Easing, runOnJS } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';
import { ProgressBar } from '../components/ProgressBar';

const { width, height } = Dimensions.get('window');

export default function GenderPreferenceScreen({ onNext }: { onNext: () => void }) {
  // Pulse Animation State
  const pulseScale = useSharedValue(0);
  const pulseOpacity = useSharedValue(1);

  const handleContinue = () => {
    // Trigger Pulse
    pulseScale.value = withTiming(20, { duration: 600, easing: Easing.out(Easing.quad) });
    pulseOpacity.value = withTiming(0, { duration: 600, easing: Easing.in(Easing.quad) }, (finished) => {
      if (finished) {
        runOnJS(onNext)();
      }
    });
  };

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  return (
    <View style={styles.container}>
      <ProgressBar progress={40} />
      {/* Pulse Wave Overlay */}
      <Animated.View style={[styles.pulseWave, pulseStyle]} pointerEvents="none">
        <LinearGradient
            colors={[THEME.colors.primary, THEME.colors.accent]}
            style={{ flex: 1 }}
        />
      </Animated.View>

      <Animated.View 
        entering={FadeInUp.duration(600).damping(20)}
        style={styles.content}
      >
        <BlurView intensity={80} tint="dark" style={styles.glassCard}>
          <View style={styles.cardContent}>
            <Text style={styles.title}>I am a...</Text>
            <View style={styles.chipsContainer}>
                {['Man', 'Woman', 'Non-binary'].map((item) => (
                    <TouchableOpacity key={item} style={styles.chip}>
                        <Text style={styles.chipText}>{item}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={[styles.title, { marginTop: 24 }]}>Interested in...</Text>
             <View style={styles.chipsContainer}>
                {['Men', 'Women', 'Everyone'].map((item) => (
                    <TouchableOpacity key={item} style={styles.chip}>
                        <Text style={styles.chipText}>{item}</Text>
                    </TouchableOpacity>
                ))}
            </View>
          </View>

            <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={handleContinue} style={styles.mainButton}>
                <LinearGradient
                    colors={[THEME.colors.primary, THEME.colors.secondary]}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={styles.gradientButton}
                >
                    <Text style={styles.buttonText}>Continue</Text>
                </LinearGradient>
                </TouchableOpacity>
            </View>
        </BlurView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: THEME.spacing.l,
  },
  pulseWave: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    // Center it roughly where the button is (bottom center-ish)
    // Or just center of screen for effect
    top: height / 2 + 100, 
    left: width / 2 - 50,
    zIndex: 100,
  },
  content: {
      width: '100%',
  },
  glassCard: {
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: THEME.colors.glassBorder,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  cardContent: {
      padding: THEME.spacing.xl,
  },
  title: {
    fontFamily: 'Inter_900Black',
    fontSize: 24,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.m,
  },
  chipsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
  },
  chip: {
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 100,
      borderWidth: 2,
      borderColor: THEME.colors.glassBorder,
      backgroundColor: 'rgba(0, 0, 0, 0.2)',
      shadowColor: '#A855F7',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 10,
  },
  chipText: {
      color: 'white',
      fontFamily: 'Inter_600SemiBold',
  },
  buttonContainer: {
      padding: THEME.spacing.xl,
      paddingTop: 0,
  },
  mainButton: {
    borderRadius: 100,
    borderWidth: 2,
    borderColor: THEME.colors.glassBorder,
    shadowColor: THEME.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  gradientButton: {
    paddingVertical: 16,
    borderRadius: 100,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },
});

