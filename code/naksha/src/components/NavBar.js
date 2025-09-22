import React from 'react';
import styled from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons';

const Container = styled.View`
	background-color: ${({ theme }) => theme.colors.surface};
	padding: ${({ theme }) => theme.spacing.lg}px;
	border-bottom-width: 1px;
	border-bottom-color: ${({ theme }) => theme.colors.border};
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
`;

const Title = styled.Text`
	color: ${({ theme }) => theme.colors.text};
	font-size: 20px;
	font-weight: 700;
`;

export default function NavBar() {
	return (
		<Container>
			<Title>Naksha</Title>
			<Ionicons name="compass" size={24} color="#FFFFFF" />
		</Container>
	);
}


