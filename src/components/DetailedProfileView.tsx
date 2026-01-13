import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
    FadeIn,
    SlideInDown,
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { User } from '../data/mockUsers';

const { width } = Dimensions.get('window');

interface DetailedProfileViewProps {
    user: User;
    onClose: () => void;
    onUpdateStatus: (id: string, status: 'none' | 'blinged' | 'matched') => void;
}

const { height } = Dimensions.get('window');
const SWIPE_THRESHOLD = 150; // Distance threshold to trigger close

export default function DetailedProfileView({
    user,
    onClose,
    onUpdateStatus
}: DetailedProfileViewProps) {
    const [activePhotoIndex, setActivePhotoIndex] = useState(0);

    // Animation values
    const blurIntensity = useSharedValue(0);
    const scale = useSharedValue(1);

    // Swipe-down gesture values
    const translateY = useSharedValue(0);
    const isClosing = useSharedValue(false);

    const status = user.status || 'none';
    const isBlinged = status === 'blinged';
    const isMatched = status === 'matched';

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const slideSize = event.nativeEvent.layoutMeasurement.width;
        const index = event.nativeEvent.contentOffset.x / slideSize;
        const roundIndex = Math.round(index);
        if (roundIndex !== activePhotoIndex) {
            setActivePhotoIndex(roundIndex);
        }
    };

    const handleBlingPress = () => {
        const isMatch = Math.random() > 0.5; // Demo logic
        onUpdateStatus(user.id, isMatch ? 'matched' : 'blinged');
    };

    const handleUnblingPress = () => {
        onUpdateStatus(user.id, 'none');
    };

    // Pan gesture for swipe-down to close
    const panGesture = Gesture.Pan()
        .onUpdate((event) => {
            // Only allow dragging down (positive Y translation)
            if (event.translationY > 0) {
                translateY.value = event.translationY;
            }
        })
        .onEnd((event) => {
            if (event.translationY > SWIPE_THRESHOLD || event.velocityY > 800) {
                // Close the profile with animation
                isClosing.value = true;
                translateY.value = withTiming(height, { duration: 300 }, () => {
                    runOnJS(onClose)();
                });
            } else {
                // Snap back to original position
                translateY.value = withSpring(0, {
                    damping: 20,
                    stiffness: 300,
                });
            }
        });

    // Animated style for the sliding container
    const animatedContainerStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    // Animated style for background opacity (dims as you drag down)
    const animatedBackgroundStyle = useAnimatedStyle(() => ({
        opacity: 1 - (translateY.value / height) * 0.5,
    }));

    return (
        <GestureDetector gesture={panGesture}>
            <Animated.View
                style={[styles.detailsOverlayContainer, animatedContainerStyle]}
                entering={SlideInDown.duration(300)}
            >
                {/* Background Dimmer/Blur for the Modal */}
                <Animated.View style={[StyleSheet.absoluteFill, animatedBackgroundStyle]}>
                    <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />
                </Animated.View>

                {/* Bling Effect Background Layers if matched/blinged */}
                {(isBlinged || isMatched) && (
                    <Animated.View entering={FadeIn.duration(500)} style={StyleSheet.absoluteFill}>
                        <LinearGradient
                            colors={isMatched ? ['rgba(255, 0, 50, 0.3)', 'rgba(255, 0, 0, 0.1)'] : ['rgba(255, 0, 255, 0.2)', 'rgba(0, 0, 255, 0.2)']}
                            style={StyleSheet.absoluteFill}
                        />
                    </Animated.View>
                )}

                {/* Swipe Indicator */}
                <View style={styles.swipeIndicator}>
                    <View style={styles.swipeIndicatorBar} />
                </View>

                {/* Close Button */}
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>

                {/* Profile Card Content */}
                <View style={styles.detailsCard}>
                    <View style={styles.photosContainer}>
                        <Image source={{ uri: user.photoUrls[0] }} style={styles.detailImage} />
                    </View>

                    <View style={styles.detailContent}>
                        <View style={styles.detailTextContainer}>
                            <Text style={styles.detailName}>{user.name}, {user.age}</Text>
                            <Text style={styles.detailDistance}>{user.distance}</Text>
                            <Text style={styles.detailBio}>{user.bio}</Text>

                            <View style={styles.tagsRow}>
                                {user.interests.map((interest, i) => (
                                    <View key={i} style={styles.tag}>
                                        <Text style={styles.tagText}>{interest}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    </View>

                    {/* Action Area */}
                    <View style={styles.actionArea}>
                        {status === 'none' && (
                            <TouchableOpacity style={styles.blingButton} onPress={handleBlingPress}>
                                <LinearGradient
                                    colors={['#FF00CC', '#333399']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={styles.blingGradient}
                                >
                                    <Text style={styles.blingButtonText}>Bling ✨</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        )}

                        {isBlinged && (
                            <View style={styles.blingedStatusContainer}>
                                <Text style={styles.blingedText}>Pending Bling ✨</Text>
                                <TouchableOpacity style={styles.unblingButton} onPress={handleUnblingPress}>
                                    <Text style={styles.unblingText}>Unbling</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        {isMatched && (
                            <View style={styles.matchedStatusContainer}>
                                <Text style={styles.matchedTitle}>It's a Match! 🔥</Text>
                                <TouchableOpacity style={styles.chatButton}>
                                    <Text style={styles.chatButtonText}>Go to Chat</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.unblingLink} onPress={handleUnblingPress}>
                                    <Text style={styles.unblingLinkText}>Unmatch</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            </Animated.View>
        </GestureDetector>
    );
}

const styles = StyleSheet.create({
    // Detail Overlay Styles
    detailsOverlayContainer: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 100,
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButton: {
        position: 'absolute',
        top: 60,
        left: 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 110,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    closeButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    swipeIndicator: {
        position: 'absolute',
        top: 15,
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 105,
    },
    swipeIndicatorBar: {
        width: 40,
        height: 5,
        borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.5)',
    },
    detailsCard: {
        width: '100%',
        height: '100%',
        backgroundColor: '#1a1a1a',
    },
    photosContainer: {
        width: '100%',
        height: '60%',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        overflow: 'hidden',
    },
    detailImage: {
        width: width,
        height: '100%',
        resizeMode: 'cover',
    },
    paginationContainer: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        marginHorizontal: 4,
    },
    paginationDotActive: {
        backgroundColor: '#fff',
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    detailContent: {
        flex: 1,
        padding: 20,
        paddingTop: 10,
    },
    detailTextContainer: {
        flex: 1,
    },
    detailName: {
        fontFamily: 'Inter_900Black',
        fontSize: 36,
        color: 'white',
        marginBottom: 4,
    },
    detailDistance: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 18,
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 16,
    },
    detailBio: {
        fontFamily: 'Inter_400Regular',
        fontSize: 18,
        color: 'rgba(255,255,255,0.9)',
        lineHeight: 26,
        marginBottom: 20,
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    tag: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginRight: 8,
        marginBottom: 8,
    },
    tagText: {
        color: 'white',
        fontFamily: 'Inter_600SemiBold',
        fontSize: 14,
    },
    actionArea: {
        height: 140, // Increased for match UI
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 40,
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    blingButton: {
        width: '85%',
        height: 60,
        borderRadius: 30,
        overflow: 'hidden',
        shadowColor: "#FF00CC",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
    },
    blingGradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    blingButtonText: {
        fontFamily: 'Inter_700Bold',
        fontSize: 20,
        color: 'white',
        letterSpacing: 1,
    },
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
});
