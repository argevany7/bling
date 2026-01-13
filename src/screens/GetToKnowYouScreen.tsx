import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import Animated, { FadeInDown, useSharedValue, useAnimatedStyle, withTiming, Easing } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';
import { ProgressBar } from '../components/ProgressBar';

export default function GetToKnowYouScreen({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.container}>
      <ProgressBar progress={25} />

      {/* Glass Card - Drops in softly */}
      <Animated.View 
        entering={FadeInDown.duration(600).damping(20)}
        style={styles.cardContainer}
      >
        <BlurView intensity={80} tint="dark" style={styles.glassCard}>
          <LinearGradient
            colors={[THEME.colors.glass, 'rgba(15, 15, 25, 0.8)']}
            style={styles.cardGradient}
          >
            <Text style={styles.title}>Get to Know You</Text>
            <Text style={styles.subtitle}>Let's start with the basics</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput 
                placeholder="Your Name" 
                placeholderTextColor={THEME.colors.textMuted}
                style={styles.input} 
              />
              
              <Text style={styles.label}>Birthday</Text>
              <TextInput 
                placeholder="DD / MM / YYYY" 
                placeholderTextColor={THEME.colors.textMuted}
                style={styles.input} 
              />
            </View>

            <TouchableOpacity onPress={onNext} style={styles.mainButton}>
               <LinearGradient
                  colors={[THEME.colors.primary, THEME.colors.secondary]}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 0}}
                  style={styles.gradientButton}
               >
                 <Text style={styles.buttonText}>Continue</Text>
               </LinearGradient>
            </TouchableOpacity>

          </LinearGradient>
        </BlurView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.l,
    paddingTop: 60,
    justifyContent: 'center',
  },
  cardContainer: {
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
  cardGradient: {
    padding: THEME.spacing.xl,
  },
  title: {
    fontFamily: 'Inter_900Black',
    fontSize: 28,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xs,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: THEME.colors.textSecondary,
    marginBottom: THEME.spacing.xl,
  },
  inputContainer: {
    gap: THEME.spacing.m,
    marginBottom: THEME.spacing.xl,
  },
  label: {
    color: THEME.colors.textSecondary,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: -8,
    marginLeft: 4,
    fontSize: 14,
  },
  input: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderWidth: 2,
    borderColor: THEME.colors.glassBorder,
    borderRadius: 12,
    padding: 16,
    color: 'white',
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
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
