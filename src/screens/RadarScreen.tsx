import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, LayoutAnimation, Platform, UIManager } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
  interpolate,
  runOnJS,
  SharedValue
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../theme';
import { User } from '../data/mockUsers';
import DetailedProfileView from '../components/DetailedProfileView';
import RadarProfileCard from '../components/RadarProfileCard';
import RadarDotView from '../components/RadarDotView';
import { Image } from 'react-native';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width, height } = Dimensions.get('window');

interface RadarScreenProps {
  users: User[];
  onProfileOpen?: () => void;
  onProfileClose?: () => void;
  onUpdateStatus: (id: string, status: 'none' | 'blinged' | 'matched') => void;
  viewMode: 'list' | 'radar';
}

export default function RadarScreen({ users, onProfileOpen, onProfileClose, onUpdateStatus, viewMode }: RadarScreenProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Filter for Radar: only show users with 'none' status (not yet blinged or matched)
  const radarUsers = users.filter(u => !u.status || u.status === 'none');

  const handleProfilePress = (user: User) => {
    setSelectedUser(user);
    onProfileOpen?.();
  };

  const handleClose = () => {
    setSelectedUser(null);
    onProfileClose?.();
  };

  const handleUpdateStatus = (userId: string, newStatus: 'none' | 'blinged' | 'matched') => {
    // Optimistic update for standard list rendering
    onUpdateStatus(userId, newStatus);

    // Also update selectedUser if it's the one being modified so UI updates immediately
    if (selectedUser?.id === userId) {
      setSelectedUser(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handlePremiumPrompt = () => {
    console.log('Premium prompt - show upgrade modal');
    // TODO: Show premium upgrade modal
  };

  return (
    <View style={styles.container}>
      {/* List View */}
      {viewMode === 'list' && (
        <Animated.View entering={FadeIn.duration(300)} exiting={FadeOut.duration(200)} style={styles.viewContainer}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={[styles.scrollContent, radarUsers.length === 0 && styles.scrollContentEmpty]}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.headerSpacer} />

            {radarUsers.length > 0 ? (
              radarUsers.map((user) => (
                <RadarProfileCard
                  key={user.id}
                  user={user}
                  onPress={handleProfilePress}
                />
              ))
            ) : (
              <Animated.View entering={FadeIn} style={styles.emptyStateContainer}>
                <Text style={styles.emptyStateEmoji}>🪑✨</Text>
                <Text style={styles.emptyStateTitle}>Nobody in your radius yet!</Text>
                <Text style={styles.emptyStateSubtitle}>
                  Early bird gets the best seats!{'\n'}
                  Be the first one here and enjoy the VIP treatment 💎
                </Text>

                <TouchableOpacity style={styles.adjustRadarButton} onPress={() => console.log('Adjust radar')}>
                  <Text style={styles.adjustRadarText}>Adjust Radar settings (Coming Soon)</Text>
                  <View style={styles.adjustRadarLine} />
                </TouchableOpacity>
              </Animated.View>
            )}

            <View style={styles.footerSpacer} />
          </ScrollView>
        </Animated.View>
      )}

      {/* Radar View */}
      {viewMode === 'radar' && (
        <Animated.View entering={FadeIn.duration(300)} exiting={FadeOut.duration(200)} style={styles.viewContainer}>
          {radarUsers.length > 0 ? (
            <RadarDotView
              users={radarUsers}
              onProfilePress={handleProfilePress}
              onPremiumPrompt={handlePremiumPrompt}
            />
          ) : (
            <View style={styles.emptyRadarContainer}>
              <Text style={styles.emptyStateEmoji}>🪑✨</Text>
              <Text style={styles.emptyStateTitle}>Nobody in your radius!</Text>
              <Text style={styles.emptyStateSubtitle}>
                First to arrive gets the best vibes!{'\n'}
                Stay tuned - someone will show up 💫
              </Text>
            </View>
          )}
        </Animated.View>
      )}

      {/* Detailed Profile Overlay */}
      {selectedUser && (
        <DetailedProfileView
          user={selectedUser}
          onClose={handleClose}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </View>
  );
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewContainer: {
    flex: 1,
  },
  emptyRadarContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: THEME.spacing.m,
    alignItems: 'center',
    paddingBottom: 20,
    paddingTop: 130, // Initial padding to avoid overlap with top bar, but content can scroll past it
  },
  scrollContentEmpty: {
    flex: 1,
    justifyContent: 'center',
  },
  headerSpacer: {
    height: 10,
  },
  footerSpacer: {
    height: 100,
  },

  // Empty State
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginTop: 50,
  },
  emptyStateEmoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyStateTitle: {
    color: '#fff',
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 10,
  },
  emptyStateSubtitle: {
    color: 'rgba(255,255,255,0.6)',
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
  },
  adjustRadarButton: {
    borderBottomWidth: 1,
    borderBottomColor: '#FF00CC',
    paddingBottom: 4,
  },
  adjustRadarText: {
    color: '#FF00CC',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
  },
  adjustRadarLine: {
    height: 2,
    backgroundColor: '#FF00CC',
    marginTop: 2,
    opacity: 0.5,
  },

  // Bling/Match Status UI
  blingedStatusContainer: {
    alignItems: 'center',
  },
  blingedText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 10,
  },
  unblingButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  unblingText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
  },

  matchedStatusContainer: {
    alignItems: 'center',
    width: '100%',
  },
  matchedTitle: {
    fontSize: 24,
    color: '#FF0055',
    fontFamily: 'Inter_900Black',
    marginBottom: 15,
    textShadowColor: 'rgba(255, 0, 85, 0.5)',
    textShadowRadius: 10,
  },
  chatButton: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 15,
  },
  chatButtonText: {
    color: '#000',
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },
  unblingLink: {

  },
  unblingLinkText: {
    color: 'rgba(255,255,255,0.4)',
    textDecorationLine: 'underline',
  },

  // Modal Styles
  modalContainer: {
    flex: 1,
    paddingTop: 60,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  modalTitle: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    color: '#fff',
  },
  modalCloseButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseText: {
    color: '#fff',
    fontSize: 16,
  },
  blingsList: {
    padding: 20,
  },
  blingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
  },
  blingItemImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  blingItemInfo: {
    flex: 1,
  },
  blingItemName: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  blingItemStatus: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    marginTop: 2,
  },
  blingItemArrow: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 24,
  },
  emptyBlings: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyBlingsText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 8,
  },
  emptyBlingsSubtext: {
    color: 'rgba(255,255,255,0.5)',
  },
  myBlingsButtonWrapper: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 100,
  },
  myBlingsButton: {
    overflow: 'hidden',
    borderRadius: 20,
  },
  myBlingsButtonBlur: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    paddingRight: 12,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  blingIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  myBlingsText: {
    color: 'white',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
});





