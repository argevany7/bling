import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { THEME } from '../theme';
import { ProgressBar } from '../components/ProgressBar';

const INTENTS = [
    { id: 'long', title: 'Long-term partner', icon: '💘' },
    { id: 'open', title: 'Open to anything', icon: '🥂' },
    { id: 'short', title: 'Short-term fun', icon: '🔥' },
];

export default function MatchIntentScreen({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.container}>
      <ProgressBar progress={70} />
        <View style={styles.header}>
            <Text style={styles.title}>What are you looking for?</Text>
            <Text style={styles.subtitle}>Be honest. No judgment.</Text>
        </View>

        <View style={styles.cardsContainer}>
            {INTENTS.map((item) => (
                <View key={item.id}>
                    <TouchableOpacity onPress={onNext}>
                        <BlurView intensity={80} tint="dark" style={styles.intentCard}>
                            <Text style={styles.icon}>{item.icon}</Text>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                        </BlurView>
                    </TouchableOpacity>
                </View>
            ))}
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.l,
    justifyContent: 'center',
  },
  header: {
      marginBottom: THEME.spacing.xl,
      alignItems: 'center',
  },
  title: {
    fontFamily: 'Inter_900Black',
    fontSize: 28,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: THEME.colors.textSecondary,
    textAlign: 'center',
  },
  cardsContainer: {
      gap: 16,
  },
  intentCard: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 24,
      borderRadius: 24,
      borderWidth: 2,
      borderColor: THEME.colors.glassBorder,
      backgroundColor: 'rgba(0, 0, 0, 0.2)',
      gap: 16,
      shadowColor: '#A855F7',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 20,
      elevation: 10,
      overflow: 'hidden',
  },
  icon: {
      fontSize: 32,
  },
  cardTitle: {
      fontFamily: 'Inter_700Bold',
      fontSize: 18,
      color: 'white',
  },
});
