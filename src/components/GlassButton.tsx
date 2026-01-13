import React from 'react';
import { StyleSheet, TouchableOpacity, Text, ViewStyle, StyleProp, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';

interface GlassButtonProps {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
}

export const GlassButton = ({ title, onPress, style, variant = 'primary', size = 'medium' }: GlassButtonProps) => {
  if (variant === 'secondary') {
    return (
      <TouchableOpacity onPress={onPress} style={[styles.secondaryButton, style]} activeOpacity={0.7}>
        <Text style={styles.secondaryText}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, style]} activeOpacity={0.8}>
      <View style={styles.overflowWrapper}>
        <BlurView intensity={40} tint="light" style={StyleSheet.absoluteFill} />
        
        {/* Primary Color Gradient - more transparent now */}
        <LinearGradient
          colors={[THEME.colors.primary, THEME.colors.secondary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { opacity: 0.7 }]} 
        />
        
        {/* Shine Gradient */}
        <LinearGradient
          colors={['rgba(255, 255, 255, 0.4)', 'rgba(255, 255, 255, 0.1)', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 0.8 }}
          style={StyleSheet.absoluteFill}
        />

        {/* Inner Border Highlight */}
        <View style={styles.innerBorder} />

        <View style={[styles.content, size === 'small' && styles.contentSmall]}>
          <Text style={[styles.text, size === 'small' && styles.textSmall]}>{title}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 100,
    shadowColor: THEME.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  overflowWrapper: {
    borderRadius: 100,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  innerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    opacity: 0.5,
  },
  content: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentSmall: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  text: {
    fontFamily: THEME.fonts.bold,
    fontSize: 17,
    color: '#FFF',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  textSmall: {
    fontSize: 14,
  },
  secondaryButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  secondaryText: {
    fontFamily: THEME.fonts.semiBold,
    fontSize: 15,
    color: THEME.colors.textSecondary,
  },
});
