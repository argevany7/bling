import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { THEME } from '../theme';

export default function FinalScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
          <BlurView intensity={80} tint="dark" style={styles.glassCard}>
            <View style={styles.cardContent}>
              <Text style={styles.title}>You're all set!</Text>
              <Text style={styles.subtitle}>Welcome to the inner circle.</Text>
              
              <View style={{ height: 60 }} />

              <TouchableOpacity onPress={onRestart} style={styles.mainButton}>
                  <LinearGradient
                      colors={[THEME.colors.primary, THEME.colors.accent]}
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 0}}
                      style={styles.gradientButton}
                  >
                      <Text style={styles.buttonText}>Enter Bling</Text>
                  </LinearGradient>
              </TouchableOpacity>
            </View>
          </BlurView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.spacing.l,
    backgroundColor: 'rgba(168, 85, 247, 0.1)',
  },
  content: {
      alignItems: 'center',
      width: '100%',
      maxWidth: 400,
  },
  glassCard: {
    width: '100%',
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
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Inter_900Black',
    fontSize: 36,
    color: 'white',
    textAlign: 'center',
    marginBottom: THEME.spacing.m,
    textShadowColor: THEME.colors.primary,
    textShadowRadius: 20,
    textShadowOffset: { width: 0, height: 0 },
  },
  subtitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    color: THEME.colors.textSecondary,
    textAlign: 'center',
  },
  mainButton: {
    borderRadius: 100,
    borderWidth: 2,
    borderColor: THEME.colors.glassBorder,
    shadowColor: THEME.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
    width: '100%',
  },
  gradientButton: {
    paddingVertical: 20,
    borderRadius: 100,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: 'white',
    fontFamily: 'Inter_900Black',
    fontSize: 20,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
