import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  variant?: 'default' | 'highlight';
}

export const GlassCard = ({ children, style, intensity = 95, variant = 'default' }: GlassCardProps) => {
  const borderColors = variant === 'highlight' 
    ? ['rgba(255, 255, 255, 0.4)', 'rgba(255, 255, 255, 0.1)']
    : ['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0.05)'];

  return (
    <View style={[styles.container, style]}>
      <BlurView intensity={intensity} tint="dark" style={StyleSheet.absoluteFill} experimentalBlurMethod="dimezisBlurView" />
      
      {/* Gradient Overlay for depth */}
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.02)']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Subtle colored tint */}
        <LinearGradient
          colors={['rgba(168, 85, 247, 0.08)', 'rgba(59, 130, 246, 0.08)']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        
        {/* Border Gradient Simulation (Top/Left highlight) */}
        <View style={styles.borderHighlight} />
        
        {children}
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: 'transparent', // Let BlurView handle the background
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  gradient: {
    flex: 1,
    padding: THEME.spacing.l,
  },
  borderHighlight: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderTopColor: 'rgba(255, 255, 255, 0.3)',
    borderLeftColor: 'rgba(255, 255, 255, 0.3)',
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    pointerEvents: 'none',
  }
});
