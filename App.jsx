import React, { useState, useEffect } from "react";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
} from "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import Login from "./screens/login";
import { Home } from "./screens/home";
import Layouting from "./screens/layouting";
import profile from "./screens/profile";

const Tab = createBottomTabNavigator();
const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);

export default function App() {
    const [user, setUser] = useState(null);
    const mainOp = useSharedValue(0);
    const mainAnim = useAnimatedStyle(() => ({ opacity: mainOp.value }), []);

    useEffect(() => {
        mainOp.value = withTiming(1, { duration: 250, easing: EASE_OUT });
    }, []);

    return (
        <SafeAreaProvider>
            {user ? (
                <Animated.View style={[{ flex: 1 }, mainAnim]}>
                    <NavigationContainer>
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
                                component={(props) => <Home {...props} user={user} onLogout={() => setUser(null)} />}
                                options={{ tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />) }}
                            />
                            <Tab.Screen
                                name="Layouting"
                                component={Layouting}
                                options={{ tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "grid" : "grid-outline"} size={size} color={color} />) }}
                            />
                            <Tab.Screen
                                name="Profile"
                                component={profile}
                                options={{ tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "person" : "person-outline"} size={size} color={color} />) }}
                            />
                        </Tab.Navigator>
                    </NavigationContainer>
                </Animated.View>
            ) : (
                <Login onLogin={setUser} />
            )}
        </SafeAreaProvider>
    );
}
