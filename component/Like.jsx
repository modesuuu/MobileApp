import React, { useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Like({ initialCount = 3 }) {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(initialCount);
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const colorAnim = useRef(new Animated.Value(0)).current;
    const AnimatedIonicons = Animated.createAnimatedComponent(Ionicons);

    const handlePress = () => {
        const newLiked = !liked;
        setLiked(newLiked);
        setLikeCount((prev) => (newLiked ? prev + 1 : prev - 1));

        Animated.sequence([
            Animated.spring(scaleAnim, { toValue: 1.4, useNativeDriver: true, speed: 50, bounciness: 10 }),
            Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 6 }),
        ]).start();

        Animated.timing(colorAnim, {
            toValue: newLiked ? 1 : 0,
            duration: 300,
            useNativeDriver: false,
        }).start();
    };

    const iconBackground = colorAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['#E0E0E0', '#FF4D4D'],
    });
    const textColor = colorAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['#757575', '#FF4D4D'],
    });

    return (
        <TouchableWithoutFeedback onPress={handlePress}>
            <View style={styles.row}>
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                    <AnimatedIonicons
                        name={liked ? 'heart' : 'heart-outline'}
                        size={24}
                        style={{ color: textColor }}
                    />
                </Animated.View>
                <Animated.Text style={[styles.label, { color: textColor }]}>
                    {liked ? 'Liked' : 'Like'}
                </Animated.Text>
                <Animated.Text style={[styles.count, { color: textColor }]}>
                    {likeCount}
                </Animated.Text>
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    iconWrapper: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
    icon: { fontSize: 18 },
    label: { fontSize: 14, fontWeight: '700' },
    count: { fontSize: 14, fontWeight: '500' },
});