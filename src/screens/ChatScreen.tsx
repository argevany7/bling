import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, FlatList, Image, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';
import { THEME } from '../theme';
import { User } from '../data/mockUsers';

interface Message {
    id: string;
    text: string;
    sender: 'me' | 'them';
    timestamp: string;
}

interface ChatScreenProps {
    user: User;
    onClose: () => void;
    onShowProfile?: () => void;
}

const MOCK_MESSAGES: Message[] = [
    { id: '1', text: 'Hey! How are you?', sender: 'them', timestamp: '10:30 AM' },
    { id: '2', text: 'I\'m doing great! Just got back from a hike 🏔️', sender: 'me', timestamp: '10:32 AM' },
    { id: '3', text: 'That sounds amazing! Where did you go?', sender: 'them', timestamp: '10:33 AM' },
    { id: '4', text: 'Tel Aviv beach trail, the views were incredible', sender: 'me', timestamp: '10:35 AM' },
    { id: '5', text: 'We should go together sometime!', sender: 'them', timestamp: '10:36 AM' },
];

const PICKUP_LINES = [
    "Are you a magician? Because whenever I look at you, everyone else disappears ✨",
    "Do you have a map? I just got lost in your eyes 🗺️",
    "Is your name Google? Because you have everything I've been searching for 🔍",
    "I must be a snowflake, because I've fallen for you ❄️",
    "Are you a parking ticket? Because you've got 'fine' written all over you 🎫",
    "Do you believe in love at first sight, or should I walk by again? 💫",
    "If beauty were time, you'd be an eternity ⏰",
    "I'm not a photographer, but I can picture us together 📸",
    "Are you a campfire? Because you're hot and I want s'more 🔥",
    "Do you have a Band-Aid? I just scraped my knee falling for you 💕",
    "Is there an airport nearby, or is that just my heart taking off? ✈️",
    "You must be made of copper and tellurium, because you're Cu-Te 🧪",
    "If you were a vegetable, you'd be a cute-cumber 🥒",
    "Are you Wi-Fi? Because I'm feeling a connection 📶",
    "I'd say God bless you, but it looks like he already did 😇",
];

export default function ChatScreen({ user, onClose, onShowProfile }: ChatScreenProps) {
    const [messageText, setMessageText] = useState('');
    const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
    const [showPickupLines, setShowPickupLines] = useState(false);
    const [displayedLines, setDisplayedLines] = useState<string[]>([]);

    // Simple animation value
    const popupProgress = useSharedValue(0);

    useEffect(() => {
        popupProgress.value = withTiming(showPickupLines ? 1 : 0, { duration: 150 });
    }, [showPickupLines]);

    const popupAnimatedStyle = useAnimatedStyle(() => ({
        opacity: popupProgress.value,
        transform: [{ scale: 0.95 + (popupProgress.value * 0.05) }],
    }));

    const overlayAnimatedStyle = useAnimatedStyle(() => ({
        opacity: popupProgress.value * 0.4,
    }));

    const handleSend = () => {
        if (messageText.trim()) {
            const newMessage: Message = {
                id: Date.now().toString(),
                text: messageText,
                sender: 'me',
                timestamp: 'Now',
            };
            setMessages([...messages, newMessage]);
            setMessageText('');
        }
    };

    const handleDicePress = () => {
        // Shuffle and pick 5 random pickup lines
        const shuffled = [...PICKUP_LINES].sort(() => Math.random() - 0.5);
        setDisplayedLines(shuffled.slice(0, 5));
        setShowPickupLines(true);
    };

    const handleShuffle = () => {
        const shuffled = [...PICKUP_LINES].sort(() => Math.random() - 0.5);
        setDisplayedLines(shuffled.slice(0, 5));
    };

    const handleSelectPickupLine = (line: string) => {
        setMessageText(line);
        setShowPickupLines(false);
    };

    const renderMessage = ({ item }: { item: Message }) => (
        <View style={[
            styles.messageBubble,
            item.sender === 'me' ? styles.myMessage : styles.theirMessage
        ]}>
            <Text style={styles.messageText}>{item.text}</Text>
            <Text style={styles.messageTime}>{item.timestamp}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={onClose}>
                    <Text style={styles.backButtonText}>‹</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.profileTouchable}
                    onPress={onShowProfile}
                    disabled={!onShowProfile}
                >
                    <Image source={{ uri: user.photoUrls[0] }} style={styles.headerAvatar} />
                    <View style={styles.headerInfo}>
                        <Text style={styles.headerName}>{user.name}</Text>
                        <Text style={styles.headerStatus}>Online</Text>
                    </View>
                </TouchableOpacity>
            </View>

            {/* Messages */}
            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderMessage}
                contentContainerStyle={styles.messagesList}
                showsVerticalScrollIndicator={false}
            />

            {/* Pickup Lines Popup - Positioned above dice button */}
            {showPickupLines && (
                <>
                    {/* Overlay to close popup */}
                    <Animated.View style={[styles.popupOverlay, overlayAnimatedStyle]}>
                        <Pressable style={StyleSheet.absoluteFill} onPress={() => setShowPickupLines(false)} />
                    </Animated.View>

                    {/* Glass Popup */}
                    <Animated.View style={[styles.pickupPopup, popupAnimatedStyle]}>
                        <BlurView intensity={80} tint="dark" style={styles.pickupPopupBlur}>
                            <Text style={styles.pickupTitle}>✨ Pickup Lines</Text>

                            {displayedLines.map((line, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.pickupItem}
                                    onPress={() => handleSelectPickupLine(line)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.pickupItemText}>{line}</Text>
                                </TouchableOpacity>
                            ))}

                            <TouchableOpacity style={styles.shuffleButton} onPress={handleShuffle}>
                                <Text style={styles.shuffleButtonText}>🎲 Shuffle</Text>
                            </TouchableOpacity>
                        </BlurView>
                    </Animated.View>
                </>
            )}

            {/* Input Area */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.inputContainer}
            >
                <BlurView intensity={40} tint="dark" style={styles.inputBlur}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Type a message..."
                        placeholderTextColor="rgba(255,255,255,0.4)"
                        value={messageText}
                        onChangeText={setMessageText}
                        multiline
                    />
                    <TouchableOpacity style={styles.diceButton} onPress={handleDicePress}>
                        <Text style={styles.diceButtonText}>🎲</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                        <Text style={styles.sendButtonText}>Send</Text>
                    </TouchableOpacity>
                </BlurView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 100,
        backgroundColor: '#1a1a1a',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 15,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    backButtonText: {
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold',
        marginTop: -2,
    },
    profileTouchable: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    headerAvatar: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        marginRight: 12,
        borderWidth: 2,
        borderColor: THEME.colors.primary,
    },
    headerInfo: {
        flex: 1,
    },
    headerName: {
        color: 'white',
        fontSize: 18,
        fontFamily: 'Inter_700Bold',
    },
    headerStatus: {
        color: '#4CAF50',
        fontSize: 13,
        fontFamily: 'Inter_400Regular',
    },
    messagesList: {
        padding: 15,
        paddingBottom: 100,
    },
    messageBubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 20,
        marginBottom: 10,
    },
    myMessage: {
        alignSelf: 'flex-end',
        backgroundColor: THEME.colors.primary,
        borderBottomRightRadius: 5,
    },
    theirMessage: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderBottomLeftRadius: 5,
    },
    messageText: {
        color: 'white',
        fontSize: 15,
        fontFamily: 'Inter_400Regular',
        lineHeight: 20,
    },
    messageTime: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 11,
        marginTop: 5,
        alignSelf: 'flex-end',
    },
    inputContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    inputBlur: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 12,
        paddingBottom: 30,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.1)',
    },
    textInput: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 10,
        color: 'white',
        fontSize: 15,
        maxHeight: 100,
        fontFamily: 'Inter_400Regular',
    },
    diceButton: {
        marginLeft: 8,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    diceButtonText: {
        fontSize: 20,
    },
    sendButton: {
        marginLeft: 8,
        backgroundColor: THEME.colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    sendButtonText: {
        color: 'white',
        fontFamily: 'Inter_600SemiBold',
        fontSize: 14,
    },
    // Popup styles
    popupOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'black',
        zIndex: 200,
    },
    pickupPopup: {
        position: 'absolute',
        bottom: 90,
        right: 15,
        left: 15,
        zIndex: 201,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
    },
    pickupPopupBlur: {
        padding: 16,
    },
    pickupTitle: {
        color: 'white',
        fontSize: 18,
        fontFamily: 'Inter_600SemiBold',
        marginBottom: 12,
        textAlign: 'center',
    },
    pickupItem: {
        backgroundColor: 'rgba(255,255,255,0.08)',
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    pickupItemText: {
        color: 'white',
        fontSize: 14,
        fontFamily: 'Inter_400Regular',
        lineHeight: 20,
    },
    shuffleButton: {
        backgroundColor: THEME.colors.primary,
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    shuffleButtonText: {
        color: 'white',
        fontSize: 15,
        fontFamily: 'Inter_600SemiBold',
    },
});
