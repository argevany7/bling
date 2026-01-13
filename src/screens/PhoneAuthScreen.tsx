import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Modal, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { THEME } from '../theme';

interface PhoneAuthScreenProps {
    onNext: (phoneNumber: string) => void;
    onBack: () => void;
    mode: 'signIn' | 'signUp';
}

const COUNTRY_CODES = [
    { code: '+972', country: 'ישראל', flag: '🇮🇱' },
    { code: '+1', country: 'USA/Canada', flag: '🇺🇸' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+49', country: 'Germany', flag: '🇩🇪' },
    { code: '+33', country: 'France', flag: '🇫🇷' },
    { code: '+39', country: 'Italy', flag: '🇮🇹' },
    { code: '+34', country: 'Spain', flag: '🇪🇸' },
    { code: '+7', country: 'Russia', flag: '🇷🇺' },
    { code: '+86', country: 'China', flag: '🇨🇳' },
    { code: '+81', country: 'Japan', flag: '🇯🇵' },
    { code: '+82', country: 'South Korea', flag: '🇰🇷' },
    { code: '+91', country: 'India', flag: '🇮🇳' },
    { code: '+55', country: 'Brazil', flag: '🇧🇷' },
    { code: '+61', country: 'Australia', flag: '🇦🇺' },
    { code: '+971', country: 'UAE', flag: '🇦🇪' },
];

export default function PhoneAuthScreen({ onNext, onBack, mode }: PhoneAuthScreenProps) {
    const [selectedCountry, setSelectedCountry] = useState(COUNTRY_CODES[0]);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isPickerVisible, setIsPickerVisible] = useState(false);

    const formatPhoneNumber = (number: string) => {
        // Remove non-digits
        const cleaned = number.replace(/\D/g, '');

        // Format Israeli phone numbers like 50-123-4567
        if (selectedCountry.code === '+972') {
            if (cleaned.length <= 2) return cleaned;
            if (cleaned.length <= 5) return `${cleaned.slice(0, 2)}-${cleaned.slice(2)}`;
            return `${cleaned.slice(0, 2)}-${cleaned.slice(2, 5)}-${cleaned.slice(5, 9)}`;
        }

        // Default formatting for other countries
        if (cleaned.length <= 3) return cleaned;
        if (cleaned.length <= 6) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
        return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
    };

    const handlePhoneChange = (text: string) => {
        // Only allow digits
        const cleaned = text.replace(/\D/g, '');
        // Limit to 10 digits
        setPhoneNumber(cleaned.slice(0, 10));
    };

    const handleContinue = () => {
        if (phoneNumber.length >= 7) {
            onNext(`${selectedCountry.code}${phoneNumber}`);
        }
    };

    const fullPhoneDisplay = phoneNumber ? `${selectedCountry.code} ${formatPhoneNumber(phoneNumber)}` : '';

    const renderCountryItem = ({ item }: { item: typeof COUNTRY_CODES[0] }) => (
        <TouchableOpacity
            style={styles.countryItem}
            onPress={() => {
                setSelectedCountry(item);
                setIsPickerVisible(false);
            }}
        >
            <Text style={styles.countryFlag}>{item.flag}</Text>
            <Text style={styles.countryName}>{item.country}</Text>
            <Text style={styles.countryCode}>{item.code}</Text>
        </TouchableOpacity>
    );

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.content}>
                {/* Back Button */}
                <TouchableOpacity style={styles.backButton} onPress={onBack}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>

                <View style={styles.cardContainer}>
                    <Text style={styles.title}>
                        {mode === 'signIn' ? 'Welcome Back' : 'Create Account'}
                    </Text>
                    <Text style={styles.subtitle}>
                        Enter your phone number to {mode === 'signIn' ? 'sign in' : 'get started'}
                    </Text>

                    {/* Phone Input Section */}
                    <View style={styles.phoneInputContainer}>
                        {/* Country Code Selector */}
                        <TouchableOpacity
                            style={styles.countryCodeButton}
                            onPress={() => setIsPickerVisible(true)}
                        >
                            <Text style={styles.countryFlag}>{selectedCountry.flag}</Text>
                            <Text style={styles.countryCodeText}>{selectedCountry.code}</Text>
                            <Text style={styles.dropdownArrow}>▼</Text>
                        </TouchableOpacity>

                        {/* Phone Number Input */}
                        <TextInput
                            style={styles.phoneInput}
                            placeholder="Phone number"
                            placeholderTextColor={THEME.colors.textMuted}
                            value={phoneNumber}
                            onChangeText={handlePhoneChange}
                            keyboardType="phone-pad"
                            maxLength={10}
                        />
                    </View>

                    {/* Live Phone Preview */}
                    <View style={styles.previewContainer}>
                        <Text style={styles.previewLabel}>Your number:</Text>
                        <Text style={styles.previewNumber}>
                            {fullPhoneDisplay || `${selectedCountry.code} XX-XXX-XXXX`}
                        </Text>
                    </View>

                    {/* Continue Button */}
                    <TouchableOpacity
                        style={[
                            styles.continueButton,
                            phoneNumber.length < 7 && styles.continueButtonDisabled
                        ]}
                        onPress={handleContinue}
                        disabled={phoneNumber.length < 7}
                    >
                        <Text style={styles.continueButtonText}>Continue</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Country Picker Modal */}
            <Modal
                visible={isPickerVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setIsPickerVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Select Country Code</Text>
                            <TouchableOpacity onPress={() => setIsPickerVisible(false)}>
                                <Text style={styles.modalCloseButton}>✕</Text>
                            </TouchableOpacity>
                        </View>
                        <FlatList
                            data={COUNTRY_CODES}
                            renderItem={renderCountryItem}
                            keyExtractor={(item) => item.code}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                </View>
            </Modal>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: THEME.spacing.l,
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: THEME.spacing.l,
        zIndex: 10,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: THEME.colors.glass,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: THEME.colors.glassBorder,
    },
    backButtonText: {
        color: THEME.colors.text,
        fontSize: 24,
        fontFamily: 'Inter_400Regular',
    },
    cardContainer: {
        width: '100%',
        maxWidth: 400,
        padding: THEME.spacing.xl,
    },
    title: {
        fontFamily: 'Inter_900Black',
        fontSize: 32,
        color: THEME.colors.text,
        marginBottom: THEME.spacing.xs,
        textAlign: 'center',
    },
    subtitle: {
        fontFamily: 'Inter_400Regular',
        fontSize: 16,
        color: THEME.colors.textSecondary,
        marginBottom: THEME.spacing.xl,
        textAlign: 'center',
    },
    phoneInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: THEME.spacing.m,
    },
    countryCodeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: THEME.colors.glass,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: THEME.colors.glassBorder,
        paddingHorizontal: 12,
        paddingVertical: 14,
        gap: 8,
    },
    countryFlag: {
        fontSize: 20,
    },
    countryCodeText: {
        color: THEME.colors.text,
        fontFamily: 'Inter_600SemiBold',
        fontSize: 16,
    },
    dropdownArrow: {
        color: THEME.colors.textMuted,
        fontSize: 10,
    },
    phoneInput: {
        flex: 1,
        backgroundColor: THEME.colors.glass,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: THEME.colors.glassBorder,
        paddingHorizontal: 16,
        paddingVertical: 14,
        color: THEME.colors.text,
        fontFamily: 'Inter_400Regular',
        fontSize: 18,
        letterSpacing: 1,
    },
    previewContainer: {
        alignItems: 'center',
        marginBottom: THEME.spacing.xl,
        paddingVertical: THEME.spacing.m,
    },
    previewLabel: {
        color: THEME.colors.textMuted,
        fontFamily: 'Inter_400Regular',
        fontSize: 12,
        marginBottom: 4,
    },
    previewNumber: {
        color: THEME.colors.textMuted,
        fontFamily: 'Inter_400Regular',
        fontSize: 14,
        letterSpacing: 1,
    },
    continueButton: {
        backgroundColor: THEME.colors.primary,
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: THEME.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    continueButtonDisabled: {
        backgroundColor: THEME.colors.textMuted,
        shadowOpacity: 0,
    },
    continueButtonText: {
        color: THEME.colors.text,
        fontFamily: 'Inter_700Bold',
        fontSize: 16,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: THEME.colors.surface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '60%',
        paddingBottom: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: THEME.spacing.l,
        borderBottomWidth: 1,
        borderBottomColor: THEME.colors.glassBorder,
    },
    modalTitle: {
        color: THEME.colors.text,
        fontFamily: 'Inter_700Bold',
        fontSize: 18,
    },
    modalCloseButton: {
        color: THEME.colors.textMuted,
        fontSize: 20,
        padding: 4,
    },
    countryItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: THEME.spacing.l,
        paddingVertical: THEME.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: THEME.colors.glassBorder,
        gap: 12,
    },
    countryName: {
        flex: 1,
        color: THEME.colors.text,
        fontFamily: 'Inter_400Regular',
        fontSize: 16,
    },
    countryCode: {
        color: THEME.colors.textSecondary,
        fontFamily: 'Inter_600SemiBold',
        fontSize: 14,
    },
});
