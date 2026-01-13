import React, { useState } from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold, Inter_900Black } from '@expo-google-fonts/inter';
import { Background } from './src/components/Background';
import { THEME } from './src/theme';

// Screen Imports
import SplashScreen from './src/screens/SplashScreen';
import SignInScreen from './src/screens/SignInScreen';
import PhoneAuthScreen from './src/screens/PhoneAuthScreen';
import OTPVerificationScreen from './src/screens/OTPVerificationScreen';
import CreateAccountScreen from './src/screens/CreateAccountScreen';
import GetToKnowYouScreen from './src/screens/GetToKnowYouScreen';
import GenderPreferenceScreen from './src/screens/GenderPreferenceScreen';
import InterestsScreen from './src/screens/InterestsScreen';
import MatchIntentScreen from './src/screens/MatchIntentScreen';
import ShortBioScreen from './src/screens/ShortBioScreen';
import PhotoUploadScreen from './src/screens/PhotoUploadScreen';
import FinalScreen from './src/screens/FinalScreen';
import HomeScreen from './src/screens/HomeScreen';

export type ScreenName =
  | 'splash'
  | 'signIn'
  | 'phoneAuth'
  | 'otpVerification'
  | 'createAccount'
  | 'getToKnowYou'
  | 'genderPreference'
  | 'interests'
  | 'matchIntent'
  | 'shortBio'
  | 'photoUpload'
  | 'final'
  | 'home';

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_900Black,
  });

  const [screen, setScreen] = useState<ScreenName>('splash');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [authMode, setAuthMode] = useState<'signIn' | 'signUp'>('signIn');

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <Background />

        {screen === 'splash' && (
          <Animated.View
            key="splash"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <SplashScreen onFinish={() => setScreen('signIn')} />
          </Animated.View>
        )}

        {screen === 'signIn' && (
          <Animated.View
            key="signIn"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <SignInScreen
              onNext={() => setScreen('home')}
              onSignUp={() => setScreen('createAccount')}
              onPhoneAuth={() => {
                setAuthMode('signIn');
                setScreen('phoneAuth');
              }}
            />
          </Animated.View>
        )}

        {screen === 'phoneAuth' && (
          <Animated.View
            key="phoneAuth"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <PhoneAuthScreen
              mode={authMode}
              onNext={(phone) => {
                setPhoneNumber(phone);
                setScreen('otpVerification');
              }}
              onBack={() => setScreen(authMode === 'signIn' ? 'signIn' : 'createAccount')}
            />
          </Animated.View>
        )}

        {screen === 'otpVerification' && (
          <Animated.View
            key="otpVerification"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <OTPVerificationScreen
              phoneNumber={phoneNumber}
              onVerify={(otp) => {
                // TODO: Verify OTP
                console.log('Verifying OTP:', otp);
                setScreen(authMode === 'signIn' ? 'home' : 'getToKnowYou');
              }}
              onBack={() => setScreen('phoneAuth')}
              onResend={() => {
                // TODO: Implement resend logic
                console.log('Resending OTP to:', phoneNumber);
              }}
            />
          </Animated.View>
        )}

        {screen === 'createAccount' && (
          <Animated.View
            key="createAccount"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <CreateAccountScreen
              onNext={() => setScreen('getToKnowYou')}
              onSignIn={() => setScreen('signIn')}
              onPhoneAuth={() => {
                setAuthMode('signUp');
                setScreen('phoneAuth');
              }}
            />
          </Animated.View>
        )}

        {screen === 'getToKnowYou' && (
          <Animated.View
            key="getToKnowYou"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <GetToKnowYouScreen onNext={() => setScreen('genderPreference')} />
          </Animated.View>
        )}

        {screen === 'genderPreference' && (
          <Animated.View
            key="genderPreference"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <GenderPreferenceScreen onNext={() => setScreen('interests')} />
          </Animated.View>
        )}

        {screen === 'interests' && (
          <Animated.View
            key="interests"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <InterestsScreen onNext={() => setScreen('matchIntent')} />
          </Animated.View>
        )}

        {screen === 'matchIntent' && (
          <Animated.View
            key="matchIntent"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <MatchIntentScreen onNext={() => setScreen('shortBio')} />
          </Animated.View>
        )}

        {screen === 'shortBio' && (
          <Animated.View
            key="shortBio"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <ShortBioScreen onNext={() => setScreen('photoUpload')} />
          </Animated.View>
        )}

        {screen === 'photoUpload' && (
          <Animated.View
            key="photoUpload"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <PhotoUploadScreen onNext={() => setScreen('final')} />
          </Animated.View>
        )}

        {screen === 'final' && (
          <Animated.View
            key="final"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <FinalScreen onRestart={() => setScreen('home')} />
          </Animated.View>
        )}

        {screen === 'home' && (
          <Animated.View
            key="home"
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
            style={{ flex: 1 }}
          >
            <HomeScreen />
          </Animated.View>
        )}
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
});
