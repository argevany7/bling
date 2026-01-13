import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';
import { ProgressBar } from '../components/ProgressBar';

const INTERESTS = [
    { name: "Music", emoji: "🎵" },
    { name: "Travel", emoji: "✈️" },
    { name: "Foodie", emoji: "🍕" },
    { name: "Art", emoji: "🎨" },
    { name: "Tech", emoji: "💻" },
    { name: "Gym", emoji: "💪" },
    { name: "Hiking", emoji: "⛰️" },
    { name: "Photography", emoji: "📸" },
    { name: "Gaming", emoji: "🎮" },
    { name: "Movies", emoji: "🎬" },
    { name: "Dancing", emoji: "💃" },
    { name: "Reading", emoji: "📚" },
    { name: "Cooking", emoji: "👨‍🍳" },
    { name: "Fashion", emoji: "👗" },
    { name: "Nature", emoji: "🌿" }
];

export default function InterestsScreen({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.container}>
      <ProgressBar progress={55} />
      <View style={styles.content}>
        <BlurView intensity={80} tint="dark" style={styles.glassCard}>
            <View style={styles.header}>
                <Text style={styles.title}>Your Interests</Text>
                <Text style={styles.subtitle}>Pick 5 things you love</Text>
            </View>

            <ScrollView contentContainerStyle={styles.chipsContainer} showsVerticalScrollIndicator={false}>
                {INTERESTS.map((item) => (
                    <View key={item.name}>
                        <TouchableOpacity style={styles.chip}>
                            <Text style={styles.chipText}>{item.emoji} {item.name}</Text>
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.footer}>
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
    padding: THEME.spacing.m,
    paddingTop: 60,
    justifyContent: 'center',
  },
  content: {
      flex: 1,
      maxHeight: '80%',
  },
  glassCard: {
    flex: 1,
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
  header: {
      padding: THEME.spacing.xl,
      paddingBottom: THEME.spacing.m,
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
  },
  chipsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
      padding: THEME.spacing.xl,
      paddingTop: 0,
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
  footer: {
      padding: THEME.spacing.xl,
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
