import React from 'react';
import styled from 'styled-components/native';
import NavBar from '../components/NavBar';
import RouteOptionCard from '../components/RouteOptionCard';

const Container = styled.View`
	flex: 1;
	background-color: ${({ theme }) => theme.colors.background};
`;

const Content = styled.ScrollView`
	flex: 1;
	padding: ${({ theme }) => theme.spacing.xl}px;
`;

const Header = styled.View`
	margin-vertical: ${({ theme }) => theme.spacing.lg}px;
`;

const AppTitle = styled.Text`
	color: ${({ theme }) => theme.colors.text};
	font-size: 28px;
	font-weight: 800;
`;

const AppSubtitle = styled.Text`
	color: ${({ theme }) => theme.colors.subtleText};
	margin-top: ${({ theme }) => theme.spacing.sm}px;
`;

export default function HomeScreen() {
	return (
		<Container>
			<NavBar />
			<Content>
				<Header>
					<AppTitle>Choose Your Route</AppTitle>
					<AppSubtitle>Purple/white modern UI with India-specific routing</AppSubtitle>
				</Header>

				<RouteOptionCard title="Fastest" subtitle="Optimized for time using real speeds" />
				<RouteOptionCard title="Eco-Friendly" subtitle="Minimize stop-go and fuel costs" />
				<RouteOptionCard title="Safest" subtitle="Well-lit roads, fewer potholes" />
				<RouteOptionCard title="Scenic" subtitle="Parks, markets, monuments" />
				<RouteOptionCard title="Cheapest" subtitle="Bus + metro with fares" />
				<RouteOptionCard title="Popular" subtitle="What locals actually take" />
			</Content>
		</Container>
	);
}


