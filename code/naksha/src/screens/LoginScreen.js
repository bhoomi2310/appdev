import React, { useState } from 'react';
import styled from 'styled-components/native';

const Container = styled.View`
	flex: 1;
	background-color: ${({ theme }) => theme.colors.background};
	padding: ${({ theme }) => theme.spacing.xl}px;
	justify-content: center;
`;

const Title = styled.Text`
	color: ${({ theme }) => theme.colors.text};
	font-size: 28px;
	font-weight: 800;
	margin-bottom: ${({ theme }) => theme.spacing.xl}px;
`;

const Input = styled.TextInput`
	background-color: ${({ theme }) => theme.colors.surface};
	color: ${({ theme }) => theme.colors.text};
	border: 1px solid ${({ theme }) => theme.colors.border};
	border-radius: ${({ theme }) => theme.radius.md}px;
	padding: ${({ theme }) => theme.spacing.lg}px;
	margin-bottom: ${({ theme }) => theme.spacing.md}px;
`;

const Button = styled.TouchableOpacity`
	background-color: ${({ theme }) => theme.colors.primary};
	padding: ${({ theme }) => theme.spacing.lg}px;
	border-radius: ${({ theme }) => theme.radius.lg}px;
	align-items: center;
	margin-top: ${({ theme }) => theme.spacing.md}px;
`;

const ButtonText = styled.Text`
	color: #fff;
	font-weight: 700;
`;

const Link = styled.Text`
	color: ${({ theme }) => theme.colors.muted};
	text-align: center;
	margin-top: ${({ theme }) => theme.spacing.md}px;
`;

export default function LoginScreen({ onSwitchToRegister, onLogin }) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleLogin = async () => {
		setLoading(true);
		setError('');
		try {
			const res = await fetch('http://localhost:8000/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, password }),
			});
			if (!res.ok) throw new Error('Login failed');
			const json = await res.json();
			onLogin(json.access_token);
		} catch (e) {
			setError('Invalid credentials');
		} finally {
			setLoading(false);
		}
	};

	return (
		<Container>
			<Title>Naksha Login</Title>
			<Input placeholder="Email" placeholderTextColor="#bbb" autoCapitalize="none" value={email} onChangeText={setEmail} />
			<Input placeholder="Password" placeholderTextColor="#bbb" secureTextEntry value={password} onChangeText={setPassword} />
			{error ? <Link style={{ color: '#ff8a8a' }}>{error}</Link> : null}
			<Button onPress={handleLogin} disabled={loading}>
				<ButtonText>{loading ? 'Signing in...' : 'Sign In'}</ButtonText>
			</Button>
			<Link onPress={onSwitchToRegister}>Create an account</Link>
		</Container>
	);
}


