import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { THEME } from '../theme';

const { width, height } = Dimensions.get('window');

export const Background = () => {
  return (
    <View style={StyleSheet.absoluteFill}>
      {/* Base Background */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: THEME.colors.background }]} />

      {/* Static Gradient Orbs for ambient light */}
      <View style={[styles.orb, styles.orb1]} />
      <View style={[styles.orb, styles.orb2]} />
      <View style={[styles.orb, styles.orb3]} />

      {/* Heavy Blur to create the mesh gradient effect */}
      <BlurView intensity={100} tint="dark" style={StyleSheet.absoluteFill} />
      
      {/* Subtle Overlay gradient for depth */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.6)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  orb: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.5,
  },
  orb1: {
    width: width * 1.2,
    height: width * 1.2,
    top: -width * 0.4,
    left: -width * 0.2,
    backgroundColor: THEME.colors.primary,
  },
  orb2: {
    width: width * 1.2,
    height: width * 1.2,
    bottom: -width * 0.4,
    right: -width * 0.2,
    backgroundColor: THEME.colors.secondary,
  },
  orb3: {
    width: width,
    height: width,
    top: height * 0.3,
    left: -width * 0.3,
    backgroundColor: THEME.colors.accent,
    opacity: 0.3,
  },
});
