import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated as RNAnimated, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { THEME } from '../theme';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface SettingsScreenProps {
  onClose?: () => void;
}

export default function SettingsScreen({ onClose }: SettingsScreenProps) {
  const [radius, setRadius] = useState(25); // meters
  const [language, setLanguage] = useState('English');
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);

  const languages = ['English', 'Spanish', 'French', 'Hebrew', 'German'];

  const renderSectionHeader = (title: string) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <View style={styles.container}>
      <BlurView intensity={90} tint="dark" style={StyleSheet.absoluteFill}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>Settings</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.content}>

          {/* Get Bling + */}
          <View style={styles.promoContainer}>
            <LinearGradient
              colors={['#FF00CC', '#333399']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.promoGradient}
            >
              <View style={styles.promoContent}>
                <View>
                  <Text style={styles.promoTitle}>Get Bling +</Text>
                  <Text style={styles.promoSubtitle}>See who likes you & more!</Text>
                </View>
                <TouchableOpacity style={styles.buttonWhite}>
                  <Text style={styles.buttonWhiteText}>Upgrade</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>

          {/* Account Settings */}
          <View style={styles.section}>
            {renderSectionHeader('Discovery')}

            <View style={styles.sliderRow}>
              <View style={styles.sliderHeader}>
                <Text style={styles.rowLabel}>Radar Radius</Text>
                <Text style={styles.rowValue}>{radius}m</Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={5}
                maximumValue={50}
                step={1}
                value={radius}
                onValueChange={(value) => setRadius(value)}
                minimumTrackTintColor="#FF00CC"
                maximumTrackTintColor="rgba(255,255,255,0.2)"
                thumbTintColor="#FF00CC"
              />
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderLabelText}>5m</Text>
                <Text style={styles.sliderLabelText}>50m</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.row} onPress={() => setShowLanguagePicker(!showLanguagePicker)}>
              <Text style={styles.rowLabel}>Language</Text>
              <View style={styles.rowRight}>
                <Text style={styles.rowValueText}>{language}</Text>
                <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.4)" />
              </View>
            </TouchableOpacity>

            {showLanguagePicker && (
              <Animated.View entering={FadeInDown} exiting={FadeOutDown} style={styles.pickerContainer}>
                {languages.map(lang => (
                  <TouchableOpacity
                    key={lang}
                    style={[styles.langOption, lang === language && styles.langOptionActive]}
                    onPress={() => {
                      setLanguage(lang);
                      setShowLanguagePicker(false);
                    }}
                  >
                    <Text style={[styles.langText, lang === language && styles.langTextActive]}>{lang}</Text>
                    {lang === language && <Ionicons name="checkmark" size={20} color="#FF00CC" />}
                  </TouchableOpacity>
                ))}
              </Animated.View>
            )}
          </View>

          <View style={styles.section}>
            {renderSectionHeader('Privacy')}
            <TouchableOpacity style={styles.row}>
              <Text style={styles.rowLabel}>Blocked Users</Text>
              <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.4)" />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            {renderSectionHeader('Subscription')}
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Plan</Text>
              <Text style={styles.rowValueText}>Free</Text>
            </View>
            <TouchableOpacity style={styles.textLink}>
              <Text style={styles.textLinkContent}>Restore Purchases</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[styles.buttonOutline, { marginTop: 40 }]}>
            <Text style={styles.buttonOutlineText}>Log Out</Text>
          </TouchableOpacity>

          <View style={{ height: 100 }} />
        </ScrollView>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 20, // Reduced from 60 since it's a bottom sheet
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: 'white',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  sectionHeader: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  rowLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: 'white',
  },
  rowInfo: {

  },
  rowValue: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowValueText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    marginRight: 10,
  },
  sliderRow: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -5,
  },
  sliderLabelText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
  },
  pickerContainer: {
    backgroundColor: 'rgba(30,30,30,0.8)',
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: -5,
    marginBottom: 10,
  },
  langOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  langOptionActive: {
    backgroundColor: 'rgba(255,0,204,0.1)',
  },
  langText: {
    color: 'white',
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
  },
  langTextActive: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FF00CC',
  },

  // Promo
  promoContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 30,
    shadowColor: "#FF00CC",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  promoGradient: {
    padding: 20,
  },
  promoContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  promoTitle: {
    fontFamily: 'Inter_900Black',
    fontSize: 22,
    color: 'white',
    marginBottom: 4,
  },
  promoSubtitle: {
    fontFamily: 'Inter_500Medium',
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  buttonWhite: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  buttonWhiteText: {
    color: '#FF00CC',
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
  },

  textLink: {
    padding: 10,
    alignItems: 'center',
  },
  textLinkContent: {
    color: '#FF00CC',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
  buttonOutline: {
    borderWidth: 1,
    borderColor: 'rgba(255,59,48,0.5)',
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonOutlineText: {
    color: '#FF3B30',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
});





