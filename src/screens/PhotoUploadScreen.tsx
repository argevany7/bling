import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { THEME } from '../theme';
import { ProgressBar } from '../components/ProgressBar';

const { width } = Dimensions.get('window');

export default function PhotoUploadScreen({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.container}>
      <ProgressBar progress={100} />
      <View style={styles.content}>
         <Text style={styles.title}>Add Photos</Text>
         <Text style={styles.subtitle}>Upload at least 2 photos</Text>

          <View style={styles.photosWrapper}>
            {/* Profile Photo - Large Circle */}
            <TouchableOpacity style={styles.profilePhotoSlot}>
               <View style={styles.profileInner}>
                 <BlurView intensity={60} tint="dark" style={styles.profileBlur}>
                   <View style={styles.profilePlaceholder}>
                     <Text style={styles.profileLabel}>Profile</Text>
                   </View>
                 </BlurView>
               </View>
            </TouchableOpacity>

            {/* Additional Photos - Smaller Grid */}
            <View style={styles.additionalPhotos}>
               {[1, 2, 3, 4].map((i) => (
                 <TouchableOpacity 
                   key={i}
                   style={styles.smallPhotoSlot}
                 >
                   <View style={styles.smallInner}>
                     <BlurView intensity={60} tint="dark" style={styles.smallBlur}>
                       <View style={styles.placeholder}>
                         <Text style={styles.plusIcon}>+</Text>
                       </View>
                     </BlurView>
                   </View>
                 </TouchableOpacity>
               ))}
            </View>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.l,
    justifyContent: 'center',
  },
  content: {
      alignItems: 'center',
      justifyContent: 'center',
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
    fontSize: 15,
    color: THEME.colors.textSecondary,
    marginBottom: THEME.spacing.xl,
    textAlign: 'center',
  },
  photosWrapper: {
    alignItems: 'center',
    marginBottom: THEME.spacing.xl,
    width: '100%',
  },
  profilePhotoSlot: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: THEME.spacing.l,
    backgroundColor: 'rgba(0, 0, 0, 0.2)', // Added background color for shadow shape
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  profileInner: {
    flex: 1,
    borderRadius: 70,
    overflow: 'hidden',
    // backgroundColor moved to outer slot
    borderWidth: 2,
    borderColor: THEME.colors.glassBorder,
    borderStyle: 'dashed',
  },
  profileBlur: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 70, // Added radius to blur view
    overflow: 'hidden', // Ensure content is clipped
  },
  profilePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: THEME.colors.textSecondary,
  },
  additionalPhotos: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    maxWidth: 300,
  },
  smallPhotoSlot: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: 'rgba(0, 0, 0, 0.2)', // Added background color
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  smallInner: {
    flex: 1,
    borderRadius: 32.5,
    overflow: 'hidden',
    // backgroundColor moved to outer slot
    borderWidth: 2,
    borderColor: THEME.colors.glassBorder,
    borderStyle: 'dashed',
  },
  smallBlur: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 32.5, // Added radius
    overflow: 'hidden',
  },
  placeholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIcon: {
    fontSize: 24,
    color: THEME.colors.textSecondary,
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
    width: '100%',
    marginTop: THEME.spacing.m,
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
