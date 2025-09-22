import React from 'react';
import styled from 'styled-components/native';

const Card = styled.TouchableOpacity`
	background-color: ${({ theme }) => theme.colors.card};
	padding: ${({ theme }) => theme.spacing.xl}px;
	border-radius: ${({ theme }) => theme.radius.lg}px;
	margin-vertical: ${({ theme }) => theme.spacing.sm}px;
	border-width: 1px;
	border-color: ${({ theme }) => theme.colors.border};
`;

const Title = styled.Text`
	color: ${({ theme }) => theme.colors.text};
	font-weight: 700;
	font-size: 16px;
`;

const Subtitle = styled.Text`
	color: ${({ theme }) => theme.colors.subtleText};
	margin-top: ${({ theme }) => theme.spacing.xs}px;
	font-size: 13px;
`;

export default function RouteOptionCard({ title, subtitle, onPress }) {
	return (
		<Card onPress={onPress} activeOpacity={0.8}>
			<Title>{title}</Title>
			<Subtitle>{subtitle}</Subtitle>
		</Card>
	);
}


