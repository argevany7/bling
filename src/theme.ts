import { StyleSheet } from 'react-native';

export const THEME = {
  colors: {
    background: '#050510', // Deep void black/navy
    primary: '#A855F7',    // Neon Purple
    secondary: '#7C3AED',  // Deep Violet
    accent: '#3B82F6',     // Electric Blue
    text: '#FFFFFF',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    textMuted: 'rgba(255, 255, 255, 0.5)',
    glass: 'rgba(30, 30, 30, 0.2)', // More transparent
    glassStrong: 'rgba(20, 20, 20, 0.4)', // More transparent
    glassBorder: 'rgba(255, 255, 255, 0.2)', // Lighter border for glass effect
    surface: '#1C1C1E',
    success: '#10B981',
    error: '#EF4444',
    neonBlue: '#3B82F6',
    neonPurple: '#A855F7',
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },
  fonts: {
    regular: 'Inter_400Regular',
    semiBold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
    black: 'Inter_900Black',
  },
  animation: {
    duration: {
        fast: 250,
        normal: 350,
        slow: 450,
        verySlow: 800,
    },
    easing: {
        // cubic-bezier(0.25, 0.1, 0.25, 1)
        default: [0.25, 0.1, 0.25, 1] as const, 
    }
  }
};

export const COMMON_STYLES = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  glassCard: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: THEME.colors.glassBorder,
    overflow: 'hidden',
  },
  shadowGlow: {
    shadowColor: THEME.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  }
});
