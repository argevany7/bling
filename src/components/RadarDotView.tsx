import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    FadeIn,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { User } from '../data/mockUsers';
import { THEME } from '../theme';

const { width, height } = Dimensions.get('window');
const RADAR_SIZE = width * 0.85;
const CENTER = RADAR_SIZE / 2;
const MAX_VISIBLE = 5; // Number of non-blurred profiles

interface RadarDotViewProps {
    users: User[];
    onProfilePress: (user: User) => void;
    onPremiumPrompt?: () => void;
}

// Calculate position on radar based on index
function getRadarPosition(index: number, total: number, layer: number = 1) {
    // Distribute users in concentric rings
    const baseAngle = (index / total) * Math.PI * 2;
    const offset = layer * 0.3; // Slight offset per layer
    const angle = baseAngle + offset;

    // Different radii for different "layers"
    const layerRadius = layer === 0 ? 0.25 : layer === 1 ? 0.55 : 0.8;
    const radius = (RADAR_SIZE / 2 - 40) * layerRadius;

    return {
        x: CENTER + Math.cos(angle) * radius - 25, // -25 for half dot size
        y: CENTER + Math.sin(angle) * radius - 25,
    };
}

export default function RadarDotView({ users, onProfilePress, onPremiumPrompt }: RadarDotViewProps) {
    const sweepRotation = useSharedValue(0);
    const pulseScale = useSharedValue(1);

    useEffect(() => {
        // Radar sweep animation
        sweepRotation.value = withRepeat(
            withTiming(360, { duration: 4000, easing: Easing.linear }),
            -1, // infinite
            false
        );

        // Pulse animation for rings
        pulseScale.value = withRepeat(
            withTiming(1.1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
            -1,
            true
        );
    }, []);

    const sweepStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${sweepRotation.value}deg` }],
    }));

    const pulseStyle = useAnimatedStyle(() => ({
        transform: [{ scale: pulseScale.value }],
        opacity: 2 - pulseScale.value,
    }));

    // Arrange users into layers
    const arrangedUsers = users.map((user, index) => {
        const layer = index < 2 ? 0 : index < 5 ? 1 : 2;
        const layerIndex = layer === 0 ? index : layer === 1 ? index - 2 : index - 5;
        const layerTotal = layer === 0 ? Math.min(users.length, 2) : layer === 1 ? Math.min(users.length - 2, 3) : users.length - 5;
        const position = getRadarPosition(layerIndex, Math.max(layerTotal, 1), layer);
        const isBlurred = index >= MAX_VISIBLE;

        return { user, position, isBlurred, index };
    });

    return (
        <Animated.View entering={FadeIn.duration(500)} style={styles.container}>
            <View style={styles.radarContainer}>
                {/* Radar Background Rings */}
                <Animated.View style={[styles.radarRing, styles.outerRing, pulseStyle]} />
                <View style={[styles.radarRing, styles.middleRing]} />
                <View style={[styles.radarRing, styles.innerRing]} />
                <View style={[styles.radarRing, styles.centerDot]} />

                {/* Cross lines */}
                <View style={styles.crossLineHorizontal} />
                <View style={styles.crossLineVertical} />

                {/* Radar Sweep */}
                <Animated.View style={[styles.sweepContainer, sweepStyle]}>
                    <LinearGradient
                        colors={['transparent', 'rgba(255, 0, 200, 0.3)', 'rgba(255, 0, 200, 0.1)', 'transparent']}
                        start={{ x: 0.5, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={styles.sweepGradient}
                    />
                </Animated.View>

                {/* User Dots */}
                {arrangedUsers.map(({ user, position, isBlurred, index }) => (
                    <TouchableOpacity
                        key={user.id}
                        style={[styles.dot, { left: position.x, top: position.y }]}
                        onPress={() => isBlurred ? onPremiumPrompt?.() : onProfilePress(user)}
                        activeOpacity={0.8}
                    >
                        <View style={styles.dotInner}>
                            <Image
                                source={{ uri: user.photoUrls[0] }}
                                style={styles.dotImage}
                                blurRadius={isBlurred ? 10 : 0}
                            />
                            {isBlurred && (
                                <View style={styles.blurOverlay}>
                                    <BlurView intensity={20} tint="dark" style={styles.blurView}>
                                        <Ionicons name="lock-closed" size={16} color="rgba(255,255,255,0.8)" />
                                    </BlurView>
                                </View>
                            )}
                            {/* Pulsing glow for non-blurred dots */}
                            {!isBlurred && (
                                <View style={styles.dotGlow} />
                            )}
                        </View>
                        {!isBlurred && (
                            <Text style={styles.dotName} numberOfLines={1}>{user.name}</Text>
                        )}
                    </TouchableOpacity>
                ))}


            </View>

            {/* Premium prompt at bottom */}
            {users.length > MAX_VISIBLE && (
                <TouchableOpacity style={styles.premiumPrompt} onPress={onPremiumPrompt}>
                    <Ionicons name="sparkles" size={16} color="#FFD700" />
                    <Text style={styles.premiumText}>Unlock {users.length - MAX_VISIBLE} more profiles with Premium</Text>
                </TouchableOpacity>
            )}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 40,
    },
    radarContainer: {
        width: RADAR_SIZE,
        height: RADAR_SIZE,
        position: 'relative',
    },
    radarRing: {
        position: 'absolute',
        borderRadius: 1000,
        borderWidth: 1,
        borderColor: 'rgba(255, 0, 200, 0.2)',
    },
    outerRing: {
        width: RADAR_SIZE,
        height: RADAR_SIZE,
        left: 0,
        top: 0,
    },
    middleRing: {
        width: RADAR_SIZE * 0.66,
        height: RADAR_SIZE * 0.66,
        left: RADAR_SIZE * 0.17,
        top: RADAR_SIZE * 0.17,
    },
    innerRing: {
        width: RADAR_SIZE * 0.33,
        height: RADAR_SIZE * 0.33,
        left: RADAR_SIZE * 0.335,
        top: RADAR_SIZE * 0.335,
    },
    centerDot: {
        width: 10,
        height: 10,
        left: CENTER - 5,
        top: CENTER - 5,
        backgroundColor: 'rgba(255, 0, 200, 0.5)',
        borderWidth: 0,
    },
    crossLineHorizontal: {
        position: 'absolute',
        width: RADAR_SIZE,
        height: 1,
        backgroundColor: 'rgba(255, 0, 200, 0.1)',
        top: CENTER,
        left: 0,
    },
    crossLineVertical: {
        position: 'absolute',
        width: 1,
        height: RADAR_SIZE,
        backgroundColor: 'rgba(255, 0, 200, 0.1)',
        left: CENTER,
        top: 0,
    },
    sweepContainer: {
        position: 'absolute',
        width: RADAR_SIZE,
        height: RADAR_SIZE,
        left: 0,
        top: 0,
    },
    sweepGradient: {
        position: 'absolute',
        width: CENTER,
        height: 2,
        top: CENTER - 1,
        left: CENTER,
        transformOrigin: 'left center',
    },
    dot: {
        position: 'absolute',
        alignItems: 'center',
    },
    dotInner: {
        width: 50,
        height: 50,
        borderRadius: 25,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: 'rgba(255, 0, 200, 0.6)',
        backgroundColor: '#1a1a1a',
    },
    dotImage: {
        width: '100%',
        height: '100%',
    },
    blurOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    blurView: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    dotGlow: {
        position: 'absolute',
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'transparent',
        shadowColor: '#FF00CC',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
    },
    dotName: {
        color: 'white',
        fontSize: 10,
        fontFamily: 'Inter_600SemiBold',
        marginTop: 4,
        textAlign: 'center',
        maxWidth: 60,
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    youIndicator: {
        position: 'absolute',
        left: CENTER - 20,
        top: CENTER - 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 0, 200, 0.3)',
        borderWidth: 2,
        borderColor: '#FF00CC',
        justifyContent: 'center',
        alignItems: 'center',
    },
    youText: {
        color: 'white',
        fontSize: 10,
        fontFamily: 'Inter_700Bold',
    },
    premiumPrompt: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 215, 0, 0.1)',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        marginTop: 30,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.3)',
    },
    premiumText: {
        color: '#FFD700',
        fontSize: 14,
        fontFamily: 'Inter_600SemiBold',
        marginLeft: 8,
    },
});
