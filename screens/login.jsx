import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    withSequence,
    withRepeat,
    Easing,
    useReducedMotion,
} from 'react-native-reanimated';

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
const EASE_IN_OUT = Easing.bezier(0.77, 0, 0.175, 1);

export default function Login({ navigation, onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passError, setPassError] = useState('');
    const [loading, setLoading] = useState(false);
    const [shakeKey, setShakeKey] = useState(0);
    const [focus, setFocus] = useState(null);
    const reduced = useReducedMotion();
    const passRef = useRef(null);

    const DEMO_USERS = [
        { email: 'raka@myapp.dev', password: 'raka123', name: 'Raka Alfarezi' },
    ];

    const screenOp = useSharedValue(0);
    const titleOp = useSharedValue(0);
    const titleY = useSharedValue(reduced ? 0 : 14);
    const cardOp = useSharedValue(0);
    const cardY = useSharedValue(reduced ? 0 : 18);
    const pressScale = useSharedValue(1);
    const spin = useSharedValue(0);
    const shakeX = useSharedValue(0);
    const eyeOp = useSharedValue(0);

    useEffect(() => {
        screenOp.value = withTiming(1, { duration: 200, easing: EASE_OUT });
        titleOp.value = withSequence(withDelay(80, withTiming(1, { duration: 240, easing: EASE_OUT })));
        titleY.value = withSequence(withDelay(80, withTiming(0, { duration: 320, easing: EASE_OUT })));
        cardOp.value = withSequence(withDelay(160, withTiming(1, { duration: 260, easing: EASE_OUT })));
        cardY.value = withSequence(withDelay(160, withTiming(0, { duration: 340, easing: EASE_OUT })));
    }, []);

    useEffect(() => {
        if (loading) {
            spin.value = withRepeat(
                withTiming(Math.PI * 2, { duration: 900, easing: Easing.linear }),
                -1,
                false
            );
        }
    }, [loading]);

    useEffect(() => {
        eyeOp.value = withTiming(showPass ? 1 : 0, { duration: 150, easing: EASE_OUT });
    }, [showPass]);

    useEffect(() => {
        if (shakeKey > 0 && !reduced) {
            shakeX.value = withSequence(
                withTiming(10, { duration: 70, easing: EASE_IN_OUT }),
                withTiming(-9, { duration: 70, easing: EASE_IN_OUT }),
                withTiming(7, { duration: 70, easing: EASE_IN_OUT }),
                withTiming(-4, { duration: 70, easing: EASE_IN_OUT }),
                withTiming(0, { duration: 70, easing: EASE_IN_OUT })
            );
        }
    }, [shakeKey]);

    const screenAnim = useAnimatedStyle(() => ({ opacity: screenOp.value }), []);
    const titleAnim = useAnimatedStyle(() => ({
        opacity: titleOp.value,
        transform: [{ translateY: titleY.value }],
    }), []);
    const cardAnim = useAnimatedStyle(() => ({
        opacity: cardOp.value,
        transform: [{ translateY: cardY.value }],
    }), []);
    const pressAnim = useAnimatedStyle(() => ({
        transform: [{ scale: pressScale.value }],
    }), []);
    const spinnerAnim = useAnimatedStyle(() => ({
        transform: [{ rotate: `${spin.value}rad` }],
    }), []);
    const shakeAnim = useAnimatedStyle(() => ({
        transform: [{ translateX: shakeX.value }],
    }), []);
    const eyeOffAnim = useAnimatedStyle(() => ({ opacity: eyeOp.value }), []);
    const eyeOnAnim = useAnimatedStyle(() => ({ opacity: 1 - eyeOp.value }), []);

    const handleLogin = () => {
        const cleanEmail = email.trim().toLowerCase();
        const emailValid = /^\S+@\S+\.\S+$/.test(cleanEmail);
        const passValid = password.length >= 6;
        setEmailError(emailValid ? '' : 'Format email belum benar');
        setPassError(passValid ? '' : 'Password minimal 6 karakter');

        if (!emailValid || !passValid) {
            setShakeKey((k) => k + 1);
            return;
        }

        setLoading(true);
        setTimeout(() => {
            const account = DEMO_USERS.find(
                (u) => u.email === cleanEmail && u.password === password
            );
            setLoading(false);
            if (!account) {
                setPassError('Email atau password salah');
                setShakeKey((k) => k + 1);
                return;
            }
            screenOp.value = withTiming(0, { duration: 200, easing: EASE_OUT });
            setTimeout(() => {
                // simpan sesi dulu, baru pindah ke layar utama
                onLogin({ name: account.name, email: account.email });
                navigation.navigate('Home');
                // Layar login tetap ada di tumpukan navigasi, jadi opacity-nya
                // dibalikin dan password dikosongkan. Kalau user tekan back,
                // form-nya kelihatan lagi, bukan layar kosong.
                setPassword('');
                screenOp.value = withDelay(500, withTiming(1, { duration: 200, easing: EASE_OUT }));
            }, 200);
        }, 900);
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <Animated.View style={[styles.screen, screenAnim]}>
                    <View style={styles.content}>
                        {/* Branding */}
                        <Animated.View style={titleAnim}>
                            <View style={styles.badgeRow}>
                                <LinearGradient
                                    colors={['#17a65b', '#007f3d']}
                                    start={{ x: 0.1, y: 0.2 }}
                                    end={{ x: 0.8, y: 0.9 }}
                                    style={styles.badge}
                                >
                                    <Ionicons name="phone-portrait" size={30} color="#fff" />
                                </LinearGradient>
                            </View>
                            <Text style={styles.title}>MY APP</Text>
                            <Text style={styles.subtitle}>UTS MOBILE 1</Text>
                        </Animated.View>

                        {/* Form */}
                        <Animated.View style={[styles.card, cardAnim]}>
                            <Text style={styles.label}>Email</Text>
                            <View style={[styles.inputRow, focus === 'email' && styles.inputRowFocused, emailError && styles.inputRowError]}>
                                <Ionicons name="mail-outline" size={18} color={focus === 'email' ? '#17a65b' : '#8e8e93'} style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Email kamu"
                                    placeholderTextColor="#b6b6b6"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    keyboardType="email-address"
                                    textContentType="emailAddress"
                                    autoComplete="email"
                                    enterKeyHint="next"
                                    returnKeyType="next"
                                    blurOnSubmit={false}
                                    value={email}
                                    onChangeText={(t) => { setEmail(t); if (emailError) setEmailError(''); }}
                                    onFocus={() => setFocus('email')}
                                    onBlur={() => setFocus(null)}
                                    onSubmitEditing={() => passRef.current?.focus()}
                                />
                            </View>
                            {emailError ? (
                                <Animated.View style={shakeAnim}>
                                    <Text style={styles.errorText}>{emailError}</Text>
                                </Animated.View>
                            ) : null}

                            <Text style={styles.label}>Password</Text>
                            <View style={[styles.inputRow, focus === 'password' && styles.inputRowFocused, passError && styles.inputRowError]}>
                                <Ionicons name="lock-closed-outline" size={18} color={focus === 'password' ? '#17a65b' : '#8e8e93'} style={styles.inputIcon} />
                                <TextInput
                                    ref={passRef}
                                    style={styles.input}
                                    placeholder="Password kamu"
                                    placeholderTextColor="#b6b6b6"
                                    secureTextEntry={!showPass}
                                    textContentType="password"
                                    autoComplete="password"
                                    enterKeyHint="done"
                                    returnKeyType="done"
                                    value={password}
                                    onChangeText={(t) => { setPassword(t); if (passError) setPassError(''); }}
                                    onFocus={() => setFocus('password')}
                                    onBlur={() => setFocus(null)}
                                    onSubmitEditing={handleLogin}
                                />
                                <Pressable
                                    hitSlop={8}
                                    onPress={() => setShowPass((s) => !s)}
                                    style={({ pressed }) => [styles.eyeBtn, pressed && { opacity: 0.6 }]}
                                >
                                    <View style={styles.eyeStack}>
                                        <Animated.View style={eyeOnAnim} pointerEvents="none">
                                            <Ionicons name="eye" size={18} color="#8e8e93" />
                                        </Animated.View>
                                        <Animated.View style={[eyeOffAnim, styles.eyeTop]} pointerEvents="none">
                                            <Ionicons name="eye-off" size={18} color="#8e8e93" />
                                        </Animated.View>
                                    </View>
                                </Pressable>
                            </View>
                            {passError ? (
                                <Animated.View style={shakeAnim}>
                                    <Text style={styles.errorText}>{passError}</Text>
                                </Animated.View>
                            ) : null}

                            <Pressable
                                disabled={loading}
                                onInPress={() => {
                                    'worklet';
                                    pressScale.value = withTiming(0.97, { duration: 100, easing: EASE_OUT });
                                }}
                                onOutPress={() => {
                                    'worklet';
                                    pressScale.value = withTiming(1, { duration: 120, easing: EASE_OUT });
                                }}
                                onPress={handleLogin}
                                style={({ pressed }) => [pressed && { opacity: 0.95 }]}
                            >
                                <Animated.View style={[styles.loginButton, pressAnim, loading && { opacity: 0.85 }]}>
                                    {loading ? (
                                        <View style={styles.loadingRow}>
                                            <Animated.View style={[styles.spinner, spinnerAnim]} />
                                            <Text style={styles.loadingText}>Memproses...</Text>
                                        </View>
                                    ) : (
                                        <View style={styles.btnRow}>
                                            <Text style={styles.btnText}>LOGIN</Text>
                                            <Ionicons name="arrow-forward" size={18} color="#fff" />
                                        </View>
                                    )}
                                </Animated.View>
                            </Pressable>
                        </Animated.View>

                        <View style={styles.demoBox}>
                            <Text style={styles.demoLabel}>AKUN DEMO</Text>
                            <Text style={styles.demoCreds}>raka@myapp.dev</Text>
                            <Text style={styles.demoCreds}>raka123</Text>
                        </View>
                    </View>
                </Animated.View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fe',
    },
    flex: {
        flex: 1,
    },
    screen: {
        flex: 1,
        justifyContent: 'center',
    },
    content: {
        paddingHorizontal: 24,
    },
    badgeRow: {
        alignItems: 'center',
        marginBottom: 20,
    },
    badge: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 30,
        fontWeight: '800',
        color: '#000',
        textAlign: 'center',
        letterSpacing: 1,
    },
    subtitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#8e8e93',
        letterSpacing: 3,
        textAlign: 'center',
        marginTop: 4,
        marginBottom: 30,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 22,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 6,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#4a4a4a',
        marginBottom: 8,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f9fe',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        height: 50,
        paddingHorizontal: 14,
        marginBottom: 14,
    },
    inputRowError: {
        borderColor: '#ff6584',
    },
    inputRowFocused: {
        borderColor: '#17a65b',
        backgroundColor: '#fff',
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#000',
        padding: 0,
    },
    errorText: {
        color: '#ff6584',
        fontSize: 12,
        fontWeight: '500',
        marginTop: -8,
        marginBottom: 8,
    },
    eyeBtn: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    eyeStack: {
        width: 20,
        height: 20,
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    eyeTop: {
        position: 'absolute',
    },
    loginButton: {
        height: 52,
        borderRadius: 26,
        backgroundColor: '#17a65b',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#17a65b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.28,
        shadowRadius: 8,
        elevation: 4,
    },
    btnRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    btnText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 1,
    },
    loadingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    spinner: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.35)',
        borderTopColor: '#fff',
    },
    loadingText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    demoBox: {
        marginTop: 18,
        backgroundColor: '#eef7f1',
        borderWidth: 1,
        borderColor: '#d3e9da',
        borderRadius: 16,
        padding: 14,
    },
    demoLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 2,
        color: '#17a65b',
        marginBottom: 6,
    },
    demoCreds: {
        fontSize: 13,
        color: '#1a1a1a',
        fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    },
});
