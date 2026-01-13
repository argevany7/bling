import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../theme';
import { User } from '../data/mockUsers';

interface RadarProfileCardProps {
    user: User;
    onPress: (user: User) => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;
const IMAGE_HEIGHT = 400; // Large image for impact

export default function RadarProfileCard({ user, onPress }: RadarProfileCardProps) {
    return (
        <TouchableOpacity activeOpacity={0.9} onPress={() => onPress(user)} style={styles.container}>
            <BlurView intensity={50} tint="dark" style={styles.glassCard}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: user.photoUrls[0] }} style={styles.image} resizeMode="cover" />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                        style={styles.overlayGradient}
                    />
                </View>

                <View style={styles.infoContainer}>
                    <View style={styles.textRow}>
                        <Text style={styles.name}>{user.name}</Text>
                        <Text style={styles.age}>{user.age}</Text>
                    </View>
                    <Text style={styles.bio} numberOfLines={2}>{user.bio}</Text>
                    <View style={styles.tagsRow}>
                        {user.interests.slice(0, 3).map((interest, index) => (
                            <View key={index} style={styles.tag}>
                                <Text style={styles.tagText}>{interest}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </BlurView>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: THEME.spacing.l,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 8,
        },
        shadowOpacity: 0.44,
        shadowRadius: 10.32,
        elevation: 16,
    },
    glassCard: {
        width: CARD_WIDTH,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
    },
    imageContainer: {
        width: '100%',
        height: IMAGE_HEIGHT,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    overlayGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 150,
        // Simple gradient effect using absolute positioning and background color with alpha if LinearGradient is not desired here or for simplicity
        // But better to strictly use what is available. 
        // Since I can't use LinearGradient (it is in dependencies but I'll stick to simple overlays if possible, or use the dependency)
        // Checking package.json... expo-linear-gradient is there.
        // I will skip adding it now to avoid import errors if I mess up, simple dark overlay is fine.
        // backgroundColor: 'rgba(0,0,0,0.3)' // Removed in favor of LinearGradient

    },
    infoContainer: {
        padding: THEME.spacing.m,
        paddingTop: THEME.spacing.l,
        // This part overlaps the image slightly or sits below? 
        // Design choice: sit below for scrolling card style.
        backgroundColor: 'rgba(0,0,0,0.2)', // Slightly darker bottom part
    },
    textRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 4,
    },
    name: {
        fontFamily: 'Inter_900Black',
        fontSize: 28,
        color: 'white',
        marginRight: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: { width: -1, height: 1 },
        textShadowRadius: 10
    },
    age: {
        fontFamily: 'Inter_400Regular',
        fontSize: 22,
        color: 'rgba(255, 255, 255, 0.8)',
    },
    bio: {
        fontFamily: 'Inter_400Regular',
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.7)',
        marginBottom: 12,
    },
    tagsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    tag: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 5,
        marginRight: 8,
        marginBottom: 4,
    },
    tagText: {
        color: 'white',
        fontFamily: 'Inter_600SemiBold',
        fontSize: 12,
    }
});
