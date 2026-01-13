import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { THEME } from '../theme';
import { User } from '../data/mockUsers';
import DetailedProfileView from '../components/DetailedProfileView';
import ChatScreen from './ChatScreen';

interface MyBlingsScreenProps {
    users: User[];
    onProfileOpen?: () => void;
    onProfileClose?: () => void;
    onUpdateStatus: (id: string, status: 'none' | 'blinged' | 'matched') => void;
}

export default function MyBlingsScreen({ users, onProfileOpen, onProfileClose, onUpdateStatus }: MyBlingsScreenProps) {
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [chatUser, setChatUser] = useState<User | null>(null);
    const [showChatProfile, setShowChatProfile] = useState(false);

    // Filter for Blings/Matches
    const myBlings = users.filter(u => u.status === 'blinged' || u.status === 'matched');

    const handleProfilePress = (user: User) => {
        setSelectedUser(user);
        onProfileOpen?.();
    };

    const handleClose = () => {
        setSelectedUser(null);
        onProfileClose?.();
    };

    const handleChatPress = (user: User) => {
        setChatUser(user);
        onProfileOpen?.();
    };

    const handleCloseChat = () => {
        setChatUser(null);
        setShowChatProfile(false);
        onProfileClose?.();
    };

    const handleShowChatProfile = () => {
        setShowChatProfile(true);
    };

    const handleCloseChatProfile = () => {
        setShowChatProfile(false);
    };

    const handleUpdateStatus = (userId: string, newStatus: 'none' | 'blinged' | 'matched') => {
        onUpdateStatus(userId, newStatus);
        if (selectedUser?.id === userId) {
            setSelectedUser(prev => prev ? { ...prev, status: newStatus } : null);
        }
    };

    return (
        <View style={styles.container}>
            {/* Header with Logo or Title */}
            <View style={styles.headerContainer}>
                <BlurView intensity={20} tint="light" style={styles.headerBlur}>
                    <Text style={styles.headerTitle}>My Blings</Text>
                </BlurView>
            </View>

            <FlatList
                data={myBlings}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.blingItem}>
                        <TouchableOpacity
                            style={styles.blingItemTouchable}
                            onPress={() => handleProfilePress(item)}
                        >
                            <Image source={{ uri: item.photoUrls[0] }} style={styles.blingItemImage} />
                            <View style={styles.blingItemInfo}>
                                <Text style={styles.blingItemName}>{item.name}, {item.age}</Text>
                                <Text style={styles.blingItemStatus}>
                                    {item.status === 'matched' ? '🔥 It\'s a Match!' : '✨ Blinged'}
                                </Text>
                            </View>
                        </TouchableOpacity>
                        {item.status === 'matched' && (
                            <TouchableOpacity
                                style={styles.chatButton}
                                onPress={() => handleChatPress(item)}
                            >
                                <Text style={styles.chatButtonText}>💬</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity onPress={() => handleProfilePress(item)}>
                            <Text style={styles.blingItemArrow}>›</Text>
                        </TouchableOpacity>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyTitle}>No Blings Yet</Text>
                        <Text style={styles.emptySubtitle}>Go make some moves!</Text>
                    </View>
                }
            />

            {selectedUser && (
                <DetailedProfileView
                    user={selectedUser}
                    onClose={handleClose}
                    onUpdateStatus={handleUpdateStatus}
                />
            )}

            {chatUser && (
                <ChatScreen
                    user={chatUser}
                    onClose={handleCloseChat}
                    onShowProfile={handleShowChatProfile}
                />
            )}

            {chatUser && showChatProfile && (
                <DetailedProfileView
                    user={chatUser}
                    onClose={handleCloseChatProfile}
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
        paddingHorizontal: 20,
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
    blingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.08)',
        padding: 12,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    blingItemTouchable: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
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
    chatButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: THEME.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    chatButtonText: {
        fontSize: 18,
    },
    blingItemArrow: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: 24,
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyTitle: {
        color: '#fff',
        fontSize: 20,
        fontFamily: 'Inter_700Bold',
        marginBottom: 8,
    },
    emptySubtitle: {
        color: 'rgba(255,255,255,0.5)',
        fontFamily: 'Inter_400Regular',
        fontSize: 16,
    },
});
