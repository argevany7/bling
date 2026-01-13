import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Image, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';

interface ProfileEditScreenProps {
  onBack: () => void;
}

const { width } = Dimensions.get('window');

export default function ProfileEditScreen({ onBack }: ProfileEditScreenProps) {
  const [name, setName] = useState('John Doe');
  const [bio, setBio] = useState('Living life to the fullest! 🚀\nLove traveling and meeting new people.');
  const [age] = useState('24'); // Fixed age

  // Mock Data for Photos and Interests
  const [photos, setPhotos] = useState([
    'https://i.pravatar.cc/150?img=12',
    'https://i.pravatar.cc/150?img=32',
    'https://i.pravatar.cc/150?img=10',
  ]);

  const [interests, setInterests] = useState(['Music', 'Travel', 'Art', 'Photography', 'Gym']);
  const [availableInterests] = useState(['Dancing', 'Foodie', 'Tech', 'Nature', 'Fashion']);

  const removePhoto = (index: number) => {
    const newPhotos = [...photos];
    newPhotos.splice(index, 1);
    setPhotos(newPhotos);
  };

  const removeInterest = (interest: string) => {
    setInterests(interests.filter(i => i !== interest));
  };

  const addInterest = (interest: string) => {
    if (!interests.includes(interest)) {
      setInterests([...interests, interest]);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerSpacer} />

      {/* Header Section */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <BlurView intensity={60} tint="dark" style={styles.backButtonGlass}>
            <Text style={styles.backButtonText}>✕</Text>
          </BlurView>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{ width: 50 }} />
      </View>

      <View style={styles.formContainer}>

        {/* Photos Section */}
        <View style={styles.section}>
          <Text style={styles.label}>Photos</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photosScroll}>
            {photos.map((photo, index) => (
              <View key={index} style={styles.photoContainer}>
                <Image source={{ uri: photo }} style={styles.photo} />
                <TouchableOpacity style={styles.removePhotoButton} onPress={() => removePhoto(index)}>
                  <Text style={styles.removePhotoText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={styles.addPhotoButton}>
              <Text style={styles.addPhotoPlus}>+</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Basic Info */}
        <BlurView intensity={80} tint="dark" style={styles.glassCard}>
          <View style={styles.cardContent}>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Name</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Your name"
                  placeholderTextColor="rgba(255,255,255,0.4)"
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Age (Cannot be changed)</Text>
              <View style={[styles.inputContainer, styles.disabledInput]}>
                <Text style={[styles.input, { color: 'rgba(255,255,255,0.5)' }]}>{age}</Text>
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Bio</Text>
              <View style={[styles.inputContainer, styles.textAreaContainer]}>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={bio}
                  onChangeText={setBio}
                  multiline
                  placeholder="Tell us about yourself..."
                  placeholderTextColor="rgba(255,255,255,0.4)"
                />
              </View>
            </View>
          </View>
        </BlurView>

        {/* Interests Section */}
        <View style={[styles.section, { marginTop: 24 }]}>
          <Text style={styles.label}>Interests</Text>
          <View style={styles.interestsContainer}>
            {interests.map((interest) => (
              <TouchableOpacity key={interest} style={styles.interestTag} onPress={() => removeInterest(interest)}>
                <Text style={styles.interestText}>{interest} ✕</Text>
              </TouchableOpacity>
            ))}
            {/* Add More Interests Mock */}
            <TouchableOpacity style={[styles.interestTag, styles.addInterestTag]}>
              <Text style={styles.addInterestText}>+ Add Interest</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity onPress={onBack} style={styles.saveButton}>
          <LinearGradient
            colors={[THEME.colors.primary, THEME.colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}
          >
            <Text style={styles.buttonText}>Save Changes</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Background is handled by parent or transparent
  },
  contentContainer: {
    paddingBottom: 40,
  },
  headerSpacer: {
    height: 60, // Match the closed profile height roughly or safe area
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: THEME.spacing.m,
    marginBottom: THEME.spacing.l,
    marginTop: 20,
  },
  headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: 'white',
  },
  backButton: {
    width: 50,
  },
  backButtonGlass: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    width: 40,
    height: 40,
    justifyContent: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
  },
  backButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: 'white',
  },
  formContainer: {
    paddingHorizontal: THEME.spacing.m,
  },
  section: {
    marginBottom: THEME.spacing.l,
  },
  label: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  photosScroll: {
    marginBottom: 8,
  },
  photoContainer: {
    width: 100,
    height: 140,
    borderRadius: 16,
    marginRight: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  photo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removePhotoButton: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removePhotoText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  addPhotoButton: {
    width: 100,
    height: 140,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    borderStyle: 'dashed',
  },
  addPhotoPlus: {
    fontSize: 40,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '300',
  },
  glassCard: {
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  cardContent: {
    padding: 20,
  },
  formGroup: {
    marginBottom: 20,
  },
  inputContainer: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    backgroundColor: 'rgba(0,0,0,0.2)',
    overflow: 'hidden',
  },
  disabledInput: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(255,255,255,0.05)',
  },
  input: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    color: 'white',
    padding: 16,
  },
  textAreaContainer: {
    minHeight: 120,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  interestTag: {
    backgroundColor: 'rgba(168, 85, 247, 0.2)',
    borderRadius: 100,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.4)',
  },
  addInterestTag: {
    backgroundColor: 'transparent',
    borderColor: 'rgba(255,255,255,0.3)',
    borderStyle: 'dashed',
  },
  interestText: {
    color: 'white',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
  addInterestText: {
    color: 'rgba(255,255,255,0.7)',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
  saveButton: {
    marginTop: 32,
    borderRadius: 100,
    overflow: 'hidden',
    shadowColor: THEME.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  gradientButton: {
    paddingVertical: 18,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: 'white',
    fontFamily: 'Inter_800ExtraBold',
    fontSize: 18,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});





