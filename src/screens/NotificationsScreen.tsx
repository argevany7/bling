import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../theme';

const { width } = Dimensions.get('window');

interface NotificationsScreenProps {
    onClose?: () => void;
}

export default function NotificationsScreen({ onClose }: NotificationsScreenProps) {

    // Dummy data
    const notifications = [
        { id: 1, type: 'match', text: 'You have a new match!', time: '2m ago', read: false },
        { id: 2, type: 'message', text: 'Sarah sent you a message.', time: '1h ago', read: true },
        { id: 3, type: 'system', text: 'Welcome to Bling +!', time: '1d ago', read: true },
    ];

    return (
        <View style={styles.container}>
            <BlurView intensity={90} tint="dark" style={StyleSheet.absoluteFill}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Ionicons name="close" size={24} color="white" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Notifications</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    {notifications.map((notif) => (
                        <View key={notif.id} style={[styles.notificationItem, !notif.read && styles.unreadItem]}>
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name={notif.type === 'match' ? 'heart' : notif.type === 'message' ? 'chatbubble' : 'information-circle'}
                                    size={24}
                                    color={notif.type === 'match' ? '#FF00CC' : 'white'}
                                />
                            </View>
                            <View style={styles.textContainer}>
                                <Text style={styles.notifText}>{notif.text}</Text>
                                <Text style={styles.timeText}>{notif.time}</Text>
                            </View>
                            {!notif.read && <View style={styles.dot} />}
                        </View>
                    ))}

                    {notifications.length === 0 && (
                        <View style={styles.emptyState}>
                            <Ionicons name="notifications-off-outline" size={48} color="rgba(255,255,255,0.3)" />
                            <Text style={styles.emptyText}>No notifications yet</Text>
                        </View>
                    )}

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
        paddingTop: 20, // Reduced from 60
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    closeButton: {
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
    notificationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        marginBottom: 10,
    },
    unreadItem: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderLeftWidth: 3,
        borderLeftColor: '#FF00CC',
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    textContainer: {
        flex: 1,
    },
    notifText: {
        fontFamily: 'Inter_500Medium',
        color: 'white',
        fontSize: 14,
        marginBottom: 4,
    },
    timeText: {
        fontFamily: 'Inter_400Regular',
        color: 'rgba(255,255,255,0.5)',
        fontSize: 12,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FF00CC',
        marginLeft: 10,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontFamily: 'Inter_500Medium',
        color: 'rgba(255,255,255,0.3)',
        fontSize: 16,
        marginTop: 20,
    }
});
