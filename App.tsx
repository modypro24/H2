import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from "react-native-safe-area-context"
import { useState, useEffect, createContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from "./screens/HomeScreen"
import LoginScreen from "./screens/LoginScreen"
import BlockAccountScreen from "./screens/BlockAccountScreen"
import ReportsScreen from "./screens/ReportsScreen"
import SettingsScreen from "./screens/SettingsScreen"
import { colors, darkColors, spacing, typography, borderRadius, shadows } from './lib/theme';

const Stack = createNativeStackNavigator();

// Theme Context with proper default values
export const ThemeContext = createContext<{
  isDark: boolean;
  toggleTheme: () => void;
  colors: typeof colors;
}>({
  isDark: false,
  toggleTheme: () => {},
  colors: colors,
});

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="BlockAccount" component={BlockAccountScreen} />
      <Stack.Screen name="Reports" component={ReportsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      const savedUserId = await AsyncStorage.getItem('userId');

      if (savedTheme) {
        setIsDark(savedTheme === 'dark');
      }

      if (savedUserId) {
        setUserId(savedUserId);
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    } catch (error) {
      console.error('Init failed:', error);
      setIsLoggedIn(false);
    }
  };

  const toggleTheme = async () => {
    try {
      const newTheme = !isDark;
      setIsDark(newTheme);
      await AsyncStorage.setItem('theme', newTheme ? 'dark' : 'light');
    } catch (error) {
      console.error('Theme toggle failed:', error);
    }
  };

  if (isLoggedIn === null) {
    return (
      <SafeAreaProvider style={styles.container}>
        <View style={[styles.loadingContainer, { backgroundColor: isDark ? darkColors.background : colors.background }]}>
          <ActivityIndicator size="large" color={isDark ? darkColors.primary : colors.primary} />
        </View>
      </SafeAreaProvider>
    );
  }

  const currentColors = isDark ? darkColors : colors;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors: currentColors }}>
      <SafeAreaProvider style={[styles.container, { backgroundColor: currentColors.background }]}>
        <NavigationContainer>
          {isLoggedIn ? <AppStack /> : <AuthStack />}
        </NavigationContainer>
      </SafeAreaProvider>
    </ThemeContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});