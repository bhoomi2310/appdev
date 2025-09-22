import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider } from 'styled-components/native';
import HomeScreen from './src/screens/HomeScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import { theme } from './src/theme';

export default function App() {
	const [token, setToken] = useState(null);
	const [showRegister, setShowRegister] = useState(false);

	return (
		<ThemeProvider theme={theme}>
			<SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
				<StatusBar style="light" />
				{token ? (
					<HomeScreen />
				) : showRegister ? (
					<RegisterScreen onSwitchToLogin={() => setShowRegister(false)} onRegistered={() => setShowRegister(false)} />
				) : (
					<LoginScreen onSwitchToRegister={() => setShowRegister(true)} onLogin={(t) => setToken(t)} />
				)}
			</SafeAreaView>
		</ThemeProvider>
	);
}


