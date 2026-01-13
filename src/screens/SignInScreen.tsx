import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { THEME } from '../theme';

interface SignInScreenProps {
  onNext: () => void;
  onSignUp: () => void;
  onPhoneAuth?: () => void;
}

export default function SignInScreen({ onNext, onSignUp, onPhoneAuth }: SignInScreenProps) {
  const handleAppleLogin = () => {
    // TODO: Implement Apple Sign In
    onNext();
  };

  const handleFacebookLogin = () => {
    // TODO: Implement Facebook Sign In
    onNext();
  };

  const handlePhoneLogin = () => {
    if (onPhoneAuth) {
      onPhoneAuth();
    } else {
      onNext();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <View style={styles.cardGradient}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>

          <View style={styles.optionsContainer}>
            <TouchableOpacity onPress={handleAppleLogin} style={styles.optionButton}>
              <View style={styles.optionContent}>
                <Image
                  source={require('../../assets/apple-logo.png')}
                  style={styles.logo}
                  contentFit="contain"
                />
                <Text style={styles.optionText}>Continue with Apple</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleFacebookLogin} style={styles.optionButton}>
              <View style={styles.optionContent}>
                <Image
                  source={require('../../assets/facebook-logo.png')}
                  style={styles.logo}
                  contentFit="contain"
                />
                <Text style={styles.optionText}>Continue with Facebook</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={handlePhoneLogin} style={styles.optionButton}>
              <View style={styles.optionContent}>
                <Image
                  source={require('../../assets/phone-icon.png')}
                  style={styles.logo}
                  contentFit="contain"
                />
                <Text style={styles.optionText}>Continue with Phone</Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={onSignUp} style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>
              Don't have an account? <Text style={styles.linkText}>Sign up</Text>
            </Text>
          </TouchableOpacity>
        </View>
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
  },
  cardContainer: {
    width: '100%',
    maxWidth: 400,
  },
  cardGradient: {
    padding: THEME.spacing.xl,
  },
  title: {
    fontFamily: 'Inter_900Black',
    fontSize: 32,
    color: THEME.colors.text,
    marginBottom: THEME.spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: THEME.colors.textSecondary,
    marginBottom: THEME.spacing.xl,
    textAlign: 'center',
  },
  optionsContainer: {
    gap: THEME.spacing.m,
    marginBottom: THEME.spacing.xl,
  },
  optionButton: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  logo: {
    width: 24,
    height: 24,
  },
  optionText: {
    color: 'white',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  secondaryButton: {
    alignItems: 'center',
    marginTop: THEME.spacing.m,
  },
  secondaryButtonText: {
    color: THEME.colors.textSecondary,
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    textAlign: 'center',
  },
  linkText: {
    color: THEME.colors.primary,
    fontFamily: 'Inter_600SemiBold',
    textDecorationLine: 'underline',
  },
});
