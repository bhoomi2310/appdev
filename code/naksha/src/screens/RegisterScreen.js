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

export default function RegisterScreen({ onSwitchToLogin, onRegistered }) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleRegister = async () => {
		setLoading(true);
		setError('');
		try {
			const res = await fetch('http://localhost:8000/auth/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, password }),
			});
			if (!res.ok) throw new Error('Register failed');
			onRegistered();
		} catch (e) {
			setError('Could not create account');
		} finally {
			setLoading(false);
		}
	};

	return (
		<Container>
			<Title>Create Account</Title>
			<Input placeholder="Email" placeholderTextColor="#bbb" autoCapitalize="none" value={email} onChangeText={setEmail} />
			<Input placeholder="Password" placeholderTextColor="#bbb" secureTextEntry value={password} onChangeText={setPassword} />
			{error ? <Link style={{ color: '#ff8a8a' }}>{error}</Link> : null}
			<Button onPress={handleRegister} disabled={loading}>
				<ButtonText>{loading ? 'Creating...' : 'Register'}</ButtonText>
			</Button>
			<Link onPress={onSwitchToLogin}>Already have an account? Sign in</Link>
		</Container>
	);
}


