import React, { useRef, useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    ScrollView,
    Pressable,
    StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withDelay,
    Easing,
    useReducedMotion,
    FadeIn,
    FadeOut,
} from 'react-native-reanimated';

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

function MenuCard({ menu, index, onOpen }) {
    const reduced = useReducedMotion();
    const op = useSharedValue(0);
    const y = useSharedValue(reduced ? 0 : 12);
    const scale = useSharedValue(1);

    useEffect(() => {
        op.value = withDelay(index * 60, withTiming(1, { duration: 240, easing: EASE_OUT }));
        y.value = withDelay(index * 60, withTiming(0, { duration: 320, easing: EASE_OUT }));
    }, []);

    const anim = useAnimatedStyle(() => ({
        opacity: op.value,
        transform: [{ translateY: y.value }, { scale: scale.value }],
    }), []);

    return (
        <Pressable
            onInPress={() => {
                'worklet';
                scale.value = withTiming(0.97, { duration: 100, easing: EASE_OUT });
            }}
            onOutPress={() => {
                'worklet';
                scale.value = withTiming(1, { duration: 120, easing: EASE_OUT });
            }}
            onPress={onOpen}
            style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.9 }]}
        >
            <Animated.View style={[styles.menuCard, anim]}>
                <View style={[styles.menuIcon, { backgroundColor: menu.bg }]}>
                    <Ionicons name={menu.icon} size={20} color="#000" />
                </View>
                <Text style={styles.menuLabel}>{menu.label}</Text>
            </Animated.View>
        </Pressable>
    );
}

export const Home = ({ navigation, user, onLogout }) => {
    const today = new Date();
    const dateKey = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const [selectedDate, setSelectedDate] = useState(dateKey(today));
    const [joined, setJoined] = useState(false);
    const [notifOn, setNotifOn] = useState(true);
    const [toast, setToast] = useState(null);
    const toastTimer = useRef(null);

    const showToast = (msg) => {
        setToast(msg);
        if (toastTimer.current) clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setToast(null), 1600);
    };

    const days = Array.from({ length: 8 }, (_, i) => {
        const d = new Date(today);
        d.setDate(today.getDate() + (i - 3));
        return {
            key: dateKey(d),
            day: d.toLocaleDateString('en-US', { weekday: 'short' }),
            date: String(d.getDate()).padStart(2, '0'),
            label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            star: [0, 2, 4].includes(d.getDate()),
        };
    })

    const menus = [
        { key: 'challenge', label: 'Challenge', icon: 'flame-outline', bg: '#ffc46b', run: () => showToast('Daily Challenge ada di bawah') },
        { key: 'layouting', label: 'Layouting', icon: 'grid-outline', bg: '#a5b4fc', run: () => navigation.navigate('Layouting') },
        { key: 'profil', label: 'Profil', icon: 'person-circle-outline', bg: '#ff80bf', run: () => navigation.navigate('Profile') },
        { key: 'material', label: 'Material', icon: 'book-outline', bg: '#c4b5fd', run: () => showToast('Material sedang disiapkan') },
    ];

    const reduced = useReducedMotion();
    const profileOp = useSharedValue(0);
    const profileY = useSharedValue(reduced ? 0 : 12);
    const logoutOp = useSharedValue(0);
    const logoutY = useSharedValue(reduced ? 0 : 12);

    useEffect(() => {
        profileOp.value = withDelay(60, withTiming(1, { duration: 260, easing: EASE_OUT }));
        profileY.value = withDelay(60, withTiming(0, { duration: 340, easing: EASE_OUT }));
        logoutOp.value = withDelay(160, withTiming(1, { duration: 260, easing: EASE_OUT }));
        logoutY.value = withDelay(160, withTiming(0, { duration: 340, easing: EASE_OUT }));
    }, []);

    const profileAnim = useAnimatedStyle(() => ({
        opacity: profileOp.value,
        transform: [{ translateY: profileY.value }],
    }), []);
    const logoutAnim = useAnimatedStyle(() => ({
        opacity: logoutOp.value,
        transform: [{ translateY: logoutY.value }],
    }), []);

    const toggleJoin = () => {
        setJoined((prev) => {
            showToast(prev ? 'Kamu keluar dari Daily Challenge' : 'Kamu ikut Daily Challenge!');
            return !prev;
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#f8f9fe" />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Judul halaman */}
                <View style={styles.titleRow}>
                    <Text style={styles.pageTitle}>Home</Text>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="Cari"
                        hitSlop={6}
                        onPress={() => showToast('Cari kelas / pelatih')}
                        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
                    >
                        <Ionicons name="search-outline" size={22} color="#000" />
                    </Pressable>
                </View>

                {/* Kartu profil: foto + nama + email */}
                <Pressable
                    onPress={() => navigation.navigate('Profile')}
                    style={({ pressed }) => [pressed && styles.pressed]}
                >
                    <Animated.View style={[styles.profileCard, profileAnim]}>
                        <Image source={require('../assets/ava.png')} style={styles.profilePhoto} />
                        <View style={styles.profileTexts}>
                            <Text style={styles.profileName}>{user?.name || 'Raka Alfarezi'}</Text>
                            <Text style={styles.profileEmail}>{user?.email || 'raka@myapp.dev'}</Text>
                        </View>
                        <View style={styles.profilChip}>
                            <Text style={styles.profilChipText}>PROFIL</Text>
                        </View>
                    </Animated.View>
                </Pressable>

                {/* Grid menu */}
                <View style={styles.menuGrid}>
                    {menus.map((m, idx) => (
                        <MenuCard key={m.key} menu={m} index={idx} onOpen={m.run} />
                    ))}
                </View>

                {/* Tombol logout */}
                <Pressable
                    onPress={onLogout}
                    style={({ pressed }) => [pressed && styles.pressed]}
                >
                    <Animated.View style={[styles.logoutBtn, logoutAnim]}>
                        <Ionicons name="log-out-outline" size={18} color="#ff6584" />
                        <Text style={styles.logoutText}>LOGOUT</Text>
                    </Animated.View>
                </Pressable>

                {/* Challenge card */}
                <Pressable
                    onPress={toggleJoin}
                    style={({ pressed }) => [styles.challengeCard, pressed && styles.pressed]}
                >
                    <View style={styles.challengeContent}>
                        <Text style={styles.challengeTitle}>Daily{'\n'}Challenge</Text>
                        <Text style={styles.challengeSubtitle}>
                            Do your plan before 08:00 AM
                        </Text>

                        <View style={styles.avatarStack}>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100' }}
                                style={[styles.smallAvatar, { zIndex: 3 }]}
                            />
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100' }}
                                style={[styles.smallAvatar, { marginLeft: -10, zIndex: 2 }]}
                            />
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100' }}
                                style={[styles.smallAvatar, { marginLeft: -10, zIndex: 1 }]}
                            />
                            <View style={[styles.badgeMore, { marginLeft: -10, zIndex: 0 }]}>
                                <Text style={styles.badgeText}>+4</Text>
                            </View>
                        </View>

                        {joined && (
                            <View style={styles.joinedBadge}>
                                <Text style={styles.joinedBadgeText}>✓ Joined</Text>
                            </View>
                        )}
                    </View>

                    <Text style={styles.flowerDecor}>✳</Text>
                </Pressable>

                {/* Calendar */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.calendarContainer}
                >
                    {days.map((item) => {
                        const isSelected = item.key === selectedDate;
                        return (
                            <Pressable
                                key={item.key}
                                onPress={() => {
                                    setSelectedDate(item.key);
                                    showToast(`Rencana untuk ${item.label}, ${item.date} Apr`);
                                }}
                                style={({ pressed }) => [
                                    styles.dayCard,
                                    isSelected && styles.dayCardSelected,
                                    pressed && styles.pressed,
                                ]}
                            >
                                {item.star && (
                                    <Ionicons
                                        name="star"
                                        size={10}
                                        color={isSelected ? '#fff' : '#000'}
                                        style={{ marginBottom: 2 }}
                                    />
                                )}
                                <Text style={[styles.dayName, isSelected && styles.textSelected]}>
                                    {item.day}
                                </Text>
                                <Text style={[styles.dayDate, isSelected && styles.textSelected]}>
                                    {item.date}
                                </Text>
                            </Pressable>
                        );
                    })}
                </ScrollView>

                {/* Section header */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Your Plan</Text>
                    <Pressable
                        onPress={() => showToast('Lihat semua rencana')}
                        style={({ pressed }) => [pressed && styles.pressed]}
                    >
                        <Text style={styles.seeAllText}>See all</Text>
                    </Pressable>
                </View>

                {/* Plans */}
                <View style={styles.planGrid}>
                    <View style={[styles.planCard, styles.orangeCard]}>
                        <Pressable onPress={() => showToast('Detail: Yoga Group')} style={({ pressed }) => [pressed && styles.pressed]}>
                            <Text style={styles.intensityText}>Medium</Text>
                            <Text style={styles.planTitle}>Yoga Group</Text>

                            <View style={styles.planDetail}>
                                <Text style={styles.planText}>23 Nov.</Text>
                                <Text style={styles.planText}>14:00 _ 15:00</Text>
                                <Text style={styles.planText}>A5 Room</Text>
                            </View>
                        </Pressable>

                        <Pressable
                            accessibilityRole="switch"
                            accessibilityState={{ checked: notifOn }}
                            accessibilityLabel="Notifikasi pengingat"
                            onPress={() => {
                                setNotifOn((prev) => !prev);
                                showToast(notifOn ? 'Notifikasi Yoga Group dimatikan' : 'Notifikasi Yoga Group dinyalakan');
                            }}
                            style={({ pressed }) => [styles.bellWrapper, pressed && styles.pressed]}
                        >
                            <Ionicons
                                name={notifOn ? 'notifications' : 'notifications-off'}
                                size={48}
                                color="#9293ff"
                            />
                            {notifOn && (
                                <View style={styles.bellBadge}>
                                    <Text style={styles.bellBadgeText}>1</Text>
                                </View>
                            )}
                        </Pressable>

                        <Pressable
                            onPress={() => showToast('Profil pelatih: Brook Way')}
                            style={({ pressed }) => [styles.trainerRow, pressed && styles.pressed]}
                        >
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100' }}
                                style={styles.trainerAvatar}
                            />
                            <View>
                                <Text style={styles.trainerLabel}>trainer</Text>
                                <Text style={styles.trainerName}>Brook Way</Text>
                            </View>
                        </Pressable>
                    </View>

                    <View style={styles.rightColumn}>
                        <Pressable
                            onPress={() => showToast('Detail: Balance • Light')}
                            style={({ pressed }) => [styles.planCard, styles.blueCard, pressed && styles.pressed]}
                        >
                            <View>
                                <Text style={styles.intensityText}>Light</Text>
                                <Text style={styles.planTitle}>Balance</Text>

                                <View style={styles.planDetail}>
                                    <Text style={styles.planText}>01 Apr</Text>
                                    <Text style={styles.planText}>14:00 _ 15:00</Text>
                                    <Text style={styles.planText}>A3 Room</Text>
                                </View>
                            </View>
                        </Pressable>

                        <View style={styles.pinkCard}>
                            <Pressable
                                onPress={() => showToast('4 program lainnya')}
                                style={({ pressed }) => [styles.pinkBadge, pressed && styles.pressed]}
                            >
                                <Text style={styles.pinkBadgeText}>+4</Text>
                            </Pressable>
                            <Pressable
                                onPress={() => showToast('Lihat semua program')}
                                style={({ pressed }) => [styles.pinkIconBtn, pressed && styles.pressed]}
                            >
                                <Ionicons name="book-outline" size={16} color="#000" />
                            </Pressable>
                            <Pressable
                                onPress={() => showToast('Filter / pengaturan program')}
                                style={({ pressed }) => [styles.pinkIconBtn, pressed && styles.pressed]}
                            >
                                <Ionicons name="options-outline" size={16} color="#000" />
                            </Pressable>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Toast */}
            {toast && (
                <Animated.View
                    entering={FadeIn.duration(180)}
                    exiting={FadeOut.duration(150)}
                    style={styles.toast}
                >
                    <Text style={styles.toastText}>{toast}</Text>
                </Animated.View>
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fe',
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 30,
    },
    pressed: {
        opacity: 0.75,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    pageTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#000',
        letterSpacing: 0.5,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    profilePhoto: {
        width: 52,
        height: 52,
        borderRadius: 26,
        marginRight: 12,
    },
    profileTexts: {
        flex: 1,
    },
    profileName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    profileEmail: {
        fontSize: 12,
        color: '#8e8e93',
        marginTop: 2,
    },
    profilChip: {
        backgroundColor: '#c4b5fd',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    profilChipText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#3b385e',
        letterSpacing: 1,
    },
    menuGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    menuItem: {
        width: '48%',
        marginBottom: 12,
    },
    menuCard: {
        flex: 1,
        borderRadius: 20,
        backgroundColor: '#fff',
        padding: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    menuIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    menuLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1a1a1a',
    },
    logoutBtn: {
        height: 52,
        borderRadius: 20,
        backgroundColor: '#fff',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 3,
    },
    logoutText: {
        fontSize: 15,
        fontWeight: '800',
        color: '#ff6584',
        letterSpacing: 1,
    },
    iconButton: {
        width: 38,
        height: 38,
        borderRadius: 19,
        borderWidth: 1,
        borderColor: '#e2e2e2',
        justifyContent: 'center',
        alignItems: 'center',
    },
    challengeCard: {
        backgroundColor: '#c4b5fd',
        borderRadius: 24,
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        marginBottom: 20,
    },
    challengeContent: {
        flex: 1,
    },
    challengeTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#000',
        lineHeight: 24,
    },
    challengeSubtitle: {
        fontSize: 11,
        color: '#333',
        marginVertical: 10,
        fontWeight: '500',
    },
    avatarStack: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        alignSelf: 'flex-start',
    },
    smallAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: '#c4b5fd',
    },
    badgeMore: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#3b385e',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: '#c4b5fd',
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    joinedBadge: {
        marginTop: 10,
        alignSelf: 'flex-start',
        backgroundColor: '#3b385e',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    joinedBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    flowerDecor: {
        fontSize: 90,
        color: '#ffb84d',
        position: 'absolute',
        right: -10,
        top: -10,
    },
    calendarContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    dayCard: {
        width: 48,
        height: 64,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    dayCardSelected: {
        backgroundColor: '#000',
        borderColor: '#000',
    },
    dayName: {
        fontSize: 11,
        color: '#888',
        marginBottom: 2,
    },
    dayDate: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
    },
    textSelected: {
        color: '#fff',
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    seeAllText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#6b7280',
    },
    planGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    planCard: {
        borderRadius: 24,
        padding: 16,
    },
    orangeCard: {
        backgroundColor: '#ffc46b',
        width: '48%',
        minHeight: 240,
        justifyContent: 'space-between',
    },
    rightColumn: {
        width: '48%',
        justifyContent: 'space-between',
    },
    blueCard: {
        backgroundColor: '#a5b4fc',
        minHeight: 175,
    },
    pinkCard: {
        backgroundColor: '#ff80bf',
        height: 55,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingHorizontal: 10,
    },
    intensityText: {
        fontSize: 11,
        color: '#444',
        fontWeight: '500',
    },
    planTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#000',
        marginTop: 2,
        marginBottom: 10,
    },
    planDetail: {
        gap: 2,
    },
    planText: {
        fontSize: 11,
        color: '#222',
    },
    bellWrapper: {
        position: 'absolute',
        right: 12,
        bottom: 60,
        alignItems: 'center',
    },
    bellBadge: {
        position: 'absolute',
        top: 5,
        right: 8,
        backgroundColor: '#ff6584',
        borderRadius: 8,
        width: 14,
        height: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bellBadgeText: {
        color: '#fff',
        fontSize: 9,
        fontWeight: 'bold',
    },
    trainerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        borderRadius: 12,
    },
    trainerAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: 8,
    },
    trainerLabel: {
        fontSize: 9,
        color: '#555',
    },
    trainerName: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#000',
    },
    pinkBadge: {
        backgroundColor: '#fff',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    pinkBadgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#000',
    },
    pinkIconBtn: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: 'rgba(255,255,255,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    toast: {
        position: 'absolute',
        bottom: 24,
        alignSelf: 'center',
        backgroundColor: '#111827',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
    },
    toastText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: '600',
    },
});
