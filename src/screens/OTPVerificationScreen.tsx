import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { THEME } from '../theme';

interface OTPVerificationScreenProps {
    onVerify: (otp: string) => void;
    onBack: () => void;
    onResend: () => void;
    phoneNumber: string;
}

export default function OTPVerificationScreen({
    onVerify,
    onBack,
    onResend,
    phoneNumber
}: OTPVerificationScreenProps) {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [resendTimer, setResendTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);
    const inputRefs = useRef<(TextInput | null)[]>([]);

    useEffect(() => {
        // Start the resend timer
        const timer = setInterval(() => {
            setResendTimer((prev) => {
                if (prev <= 1) {
                    setCanResend(true);
                    clearInterval(timer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const handleOtpChange = (value: string, index: number) => {
        // Only allow digits
        if (value && !/^\d+$/.test(value)) return;

        const newOtp = [...otp];

        // Handle paste
        if (value.length > 1) {
            const digits = value.replace(/\D/g, '').slice(0, 6);
            digits.split('').forEach((digit, i) => {
                if (index + i < 6) {
                    newOtp[index + i] = digit;
                }
            });
            setOtp(newOtp);

            // Focus on the next empty input or last input
            const nextIndex = Math.min(index + digits.length, 5);
            inputRefs.current[nextIndex]?.focus();
            return;
        }

        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-submit when all digits are entered
        if (value && index === 5 && newOtp.every(digit => digit !== '')) {
            onVerify(newOtp.join(''));
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            // Move to previous input on backspace if current input is empty
            inputRefs.current[index - 1]?.focus();
            const newOtp = [...otp];
            newOtp[index - 1] = '';
            setOtp(newOtp);
        }
    };

    const handleResend = () => {
        if (canResend) {
            onResend();
            setResendTimer(60);
            setCanResend(false);
        }
    };

    const handleVerify = () => {
        if (otp.every(digit => digit !== '')) {
            onVerify(otp.join(''));
        }
    };

    const isComplete = otp.every(digit => digit !== '');

    // Mask the phone number
    const maskedPhone = phoneNumber.length > 4
        ? `${phoneNumber.slice(0, -4).replace(/./g, '•')}${phoneNumber.slice(-4)}`
        : phoneNumber;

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
                    <Text style={styles.title}>Verify Your Number</Text>
                    <Text style={styles.subtitle}>
                        Enter the 6-digit code sent to{'\n'}
                        <Text style={styles.phoneHighlight}>{maskedPhone}</Text>
                    </Text>

                    {/* OTP Input Boxes */}
                    <View style={styles.otpContainer}>
                        {otp.map((digit, index) => (
                            <TextInput
                                key={index}
                                ref={(ref) => { inputRefs.current[index] = ref; }}
                                style={[
                                    styles.otpInput,
                                    digit && styles.otpInputFilled,
                                ]}
                                value={digit}
                                onChangeText={(value) => handleOtpChange(value, index)}
                                onKeyPress={(e) => handleKeyPress(e, index)}
                                keyboardType="number-pad"
                                maxLength={6}
                                selectTextOnFocus
                                autoFocus={index === 0}
                            />
                        ))}
                    </View>

                    {/* Resend Section */}
                    <View style={styles.resendContainer}>
                        {canResend ? (
                            <TouchableOpacity onPress={handleResend}>
                                <Text style={styles.resendButton}>Resend Code</Text>
                            </TouchableOpacity>
                        ) : (
                            <Text style={styles.resendTimer}>
                                Resend code in <Text style={styles.timerHighlight}>{resendTimer}s</Text>
                            </Text>
                        )}
                    </View>

                    {/* Verify Button */}
                    <TouchableOpacity
                        style={[
                            styles.verifyButton,
                            !isComplete && styles.verifyButtonDisabled
                        ]}
                        onPress={handleVerify}
                        disabled={!isComplete}
                    >
                        <Text style={styles.verifyButtonText}>Verify</Text>
                    </TouchableOpacity>
                </View>
            </View>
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
        alignItems: 'center',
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
        fontSize: 16,
        color: THEME.colors.textSecondary,
        marginBottom: THEME.spacing.xl,
        textAlign: 'center',
        lineHeight: 24,
    },
    phoneHighlight: {
        color: THEME.colors.primary,
        fontFamily: 'Inter_600SemiBold',
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        marginBottom: THEME.spacing.xl,
    },
    otpInput: {
        width: 48,
        height: 56,
        borderRadius: 12,
        backgroundColor: THEME.colors.glass,
        borderWidth: 2,
        borderColor: THEME.colors.glassBorder,
        textAlign: 'center',
        fontSize: 24,
        fontFamily: 'Inter_700Bold',
        color: THEME.colors.text,
    },
    otpInputFilled: {
        borderColor: THEME.colors.primary,
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
    },
    resendContainer: {
        marginBottom: THEME.spacing.xl,
        alignItems: 'center',
    },
    resendTimer: {
        color: THEME.colors.textMuted,
        fontFamily: 'Inter_400Regular',
        fontSize: 14,
    },
    timerHighlight: {
        color: THEME.colors.primary,
        fontFamily: 'Inter_600SemiBold',
    },
    resendButton: {
        color: THEME.colors.primary,
        fontFamily: 'Inter_600SemiBold',
        fontSize: 16,
        textDecorationLine: 'underline',
    },
    verifyButton: {
        width: '100%',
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
    verifyButtonDisabled: {
        backgroundColor: THEME.colors.textMuted,
        shadowOpacity: 0,
    },
    verifyButtonText: {
        color: THEME.colors.text,
        fontFamily: 'Inter_700Bold',
        fontSize: 16,
    },
});
