import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';
import { ProgressBar } from '../components/ProgressBar';

export default function ShortBioScreen({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.container}>
      <ProgressBar progress={85} />
      <View style={styles.cardContainer}>
        <BlurView intensity={80} tint="dark" style={styles.glassCard}>
            <View style={styles.content}>
                <Text style={styles.title}>Your Bio</Text>
                <Text style={styles.subtitle}>What makes you, you?</Text>

                <View>
                    <TextInput 
                        style={styles.input}
                        multiline
                        placeholder="I love hiking, coding, and coffee..."
                        placeholderTextColor={THEME.colors.textMuted}
                        numberOfLines={4}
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
            </View>
        </BlurView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.l,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)', // Slight dim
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
  content: {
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
  input: {
      backgroundColor: 'rgba(0, 0, 0, 0.2)',
      borderRadius: 16,
      padding: 16,
      color: 'white',
      fontFamily: 'Inter_400Regular',
      fontSize: 16,
      height: 150,
      textAlignVertical: 'top',
      marginBottom: THEME.spacing.xl,
      borderWidth: 2,
      borderColor: THEME.colors.glassBorder,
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
