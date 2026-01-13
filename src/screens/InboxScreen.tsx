import React, { useState } from 'react';
import { User } from '../data/mockUsers';
import ChatScreen from './ChatScreen';
import DetailedProfileView from '../components/DetailedProfileView';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { THEME } from '../theme';

// Mock chat data for matched users
interface ChatData {
  lastMessage: string;
  timestamp: string;
  isOnline: boolean;
  unread: boolean;
}

const MOCK_CHAT_DATA: Record<string, ChatData> = {
  default: {
    lastMessage: 'Hey! How are you?',
    timestamp: '10:30 AM',
    isOnline: true,
    unread: true,
  },
};

interface InboxScreenProps {
  matchedUsers?: User[];
  onProfileOpen?: () => void;
  onProfileClose?: () => void;
}

export default function InboxScreen({
  matchedUsers = [],
  onProfileOpen,
  onProfileClose
}: InboxScreenProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showProfile, setShowProfile] = useState(false);

  const handleChatPress = (user: User) => {
    setSelectedUser(user);
    // Animate bottom bar down when opening chat
    onProfileOpen?.();
  };

  const handleCloseChat = () => {
    setSelectedUser(null);
    setShowProfile(false);
    // Animate bottom bar back up when closing chat
    onProfileClose?.();
  };

  const handleShowProfile = () => {
    setShowProfile(true);
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
  };

  // Generate mock chat data for each user
  const getChatData = (userId: string): ChatData => {
    const messages = [
      'Hey! How are you?',
      'That sounds amazing! 🎉',
      'Can\'t wait to see you!',
      'Let\'s grab coffee sometime ☕',
      'You\'re so funny 😂',
    ];
    const times = ['Just now', '2m ago', '15m ago', '1h ago', 'Yesterday'];
    const index = parseInt(userId) % 5;
    return {
      lastMessage: messages[index],
      timestamp: times[index],
      isOnline: index % 2 === 0,
      unread: index < 2,
    };
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerContainer}>
        <BlurView intensity={20} tint="light" style={styles.headerBlur}>
          <Text style={styles.headerTitle}>Chats</Text>
        </BlurView>
      </View>

      <ScrollView contentContainerStyle={styles.listContent}>
        {matchedUsers.length > 0 ? (
          matchedUsers.map((user) => {
            const chatData = getChatData(user.id);
            return (
              <TouchableOpacity
                key={user.id}
                style={styles.chatRow}
                onPress={() => handleChatPress(user)}
              >
                <View style={styles.avatarContainer}>
                  <Image source={{ uri: user.photoUrls[0] }} style={styles.avatar} />
                  {chatData.isOnline && <View style={styles.onlineBadge} />}
                </View>
                <View style={styles.chatContent}>
                  <View style={styles.chatHeader}>
                    <Text style={styles.chatName}>{user.name}</Text>
                    <Text style={[
                      styles.chatTime,
                      chatData.unread && styles.chatTimeUnread
                    ]}>
                      {chatData.timestamp}
                    </Text>
                  </View>
                  <View style={styles.messageRow}>
                    <Text
                      style={[
                        styles.lastMessage,
                        chatData.unread && styles.lastMessageUnread
                      ]}
                      numberOfLines={1}
                    >
                      {chatData.lastMessage}
                    </Text>
                    {chatData.unread && <View style={styles.unreadDot} />}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Chats Yet</Text>
            <Text style={styles.emptySubtitle}>When you match with someone, you can chat here!</Text>
          </View>
        )}
      </ScrollView>

      {selectedUser && (
        <ChatScreen
          user={selectedUser}
          onClose={handleCloseChat}
          onShowProfile={handleShowProfile}
        />
      )}

      {selectedUser && showProfile && (
        <DetailedProfileView
          user={selectedUser}
          onClose={handleCloseProfile}
          onUpdateStatus={() => { }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
    pointerEvents: 'none',
  },
  headerBlur: {
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
    overflow: 'hidden',
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontFamily: 'Inter_700Bold',
  },
  listContent: {
    paddingTop: 130,
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginBottom: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#1a1a1a',
  },
  chatContent: {
    flex: 1,
    justifyContent: 'center',
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  chatName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: 'white',
  },
  chatTime: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: THEME.colors.textSecondary,
  },
  chatTimeUnread: {
    color: THEME.colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastMessage: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: THEME.colors.textSecondary,
    flex: 1,
    marginRight: 10,
  },
  lastMessageUnread: {
    color: 'white',
    fontFamily: 'Inter_600SemiBold',
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: THEME.colors.primary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginTop: 50,
  },
  emptyTitle: {
    fontSize: 20,
    fontFamily: 'Inter_700Bold',
    color: 'white',
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    marginTop: 5,
  },
});




