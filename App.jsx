import React, { useState, useEffect } from "react";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
} from "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer, useNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, StyleSheet, View } from "react-native";
import Login from "./screens/login";
import { Home } from "./screens/home";
import Layouting from "./screens/layouting";
import Profile from "./screens/profile";
import Bmkg from "./screens/BMKG";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

const USER_KEY = 'myapp:user';

// Layar utama isinya tab bar. Dipisah jadi komponen sendiri biar bisa
// didaftarkan sebagai satu screen "Home" di stack navigator.
function MainTabs({ user, onLogout }) {
    return (
        <Tab.Navigator screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#17a65b',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
                backgroundColor: '#fff',
                borderTopWidth: 0,
                elevation: 5,
                shadowOpacity: 0.1,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: -3 },
            },
        }}>
            <Tab.Screen
                name="Home"
                options={{ tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />) }}
            >
                {(props) => <Home {...props} user={user} onLogout={onLogout} />}
            </Tab.Screen>
            <Tab.Screen
                name="Layouting"
                component={Layouting}
                options={{ tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "grid" : "grid-outline"} size={size} color={color} />) }}
            />
            <Tab.Screen
                name="Profile"
                component={Profile}
                options={{ tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "person" : "person-outline"} size={size} color={color} />) }}
            />
            <Tab.Screen
                name="Random"
                component={Bmkg}
                options={{ tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "sparkles" : "sparkles-outline"} size={size} color={color} />) }}
            />
        </Tab.Navigator>
    );
}

export default function App() {
    const [user, setUser] = useState(null);
    const [ready, setReady] = useState(false);
    const navigationRef = useNavigationContainerRef();
    const mainOp = useSharedValue(0);
    const mainAnim = useAnimatedStyle(() => ({ opacity: mainOp.value }), []);

    useEffect(() => {
        let alive = true;
        (async () => {
            try {
                const saved = await AsyncStorage.getItem(USER_KEY);
                if (alive && saved) setUser(JSON.parse(saved));
            } catch (e) {}
            if (alive) {
                setReady(true);
                mainOp.value = withTiming(1, { duration: 250, easing: EASE_OUT });
            }
        })();
        return () => { alive = false; };
    }, []);

    const handleLogin = async (u) => {
        setUser(u);
        try { await AsyncStorage.setItem(USER_KEY, JSON.stringify(u)); } catch (e) {}
    };

    const handleLogout = async () => {
        setUser(null);
        try { await AsyncStorage.removeItem(USER_KEY); } catch (e) {}
        // Balik ke Login sekalian bersihkan tumpukan, biar back tidak
        // bisa masuk lagi ke Home setelah logout.
        if (navigationRef.isReady()) {
            navigationRef.reset({ index: 0, routes: [{ name: 'Login' }] });
        }
    };

    if (!ready) {
        return (
            <SafeAreaProvider>
                <View style={splashStyles.container}>
                    <ActivityIndicator size="large" color="#17a65b" />
                </View>
            </SafeAreaProvider>
        );
    }

    return (
        <SafeAreaProvider>
            <Animated.View style={[{ flex: 1 }, mainAnim]}>
                <NavigationContainer ref={navigationRef}>
                    {/* Stack: Login -> Home. Kalau sesi masih ada, app langsung
                        buka di Home; kalau belum, mulai dari Login lalu
                        navigation.navigate('Home') setelah login berhasil. */}
                    <Stack.Navigator
                        initialRouteName={user ? 'Home' : 'Login'}
                        screenOptions={{ headerShown: false }}
                    >
                        <Stack.Screen name="Login">
                            {(props) => <Login {...props} onLogin={handleLogin} />}
                        </Stack.Screen>
                        <Stack.Screen name="Home">
                            {(props) => <MainTabs {...props} user={user} onLogout={handleLogout} />}
                        </Stack.Screen>
                    </Stack.Navigator>
                </NavigationContainer>
            </Animated.View>
        </SafeAreaProvider>
    );
}

const splashStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fe',
        alignItems: 'center',
        justifyContent: 'center',
    },
});
