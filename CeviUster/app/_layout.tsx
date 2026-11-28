import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/Colors';

import { useFonts } from "expo-font";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";



// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

// Agenda und Chäschtlizettel ändern selten: fünf Minuten gelten Daten als frisch.
const queryClient = new QueryClient({
	defaultOptions: { queries: { staleTime: 5 * 60 * 1000 } },
});

// Navigation (Header, Hintergrund, Tab-Leiste) nutzt dieselben Farben wie die Screens.
function navigationTheme(scheme: 'light' | 'dark') {
	const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
	const c = Colors[scheme];
	return {
		...base,
		colors: { ...base.colors, primary: c.primary, background: c.background, card: c.background, text: c.text, border: c.border },
	};
}

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
	const colorScheme = useColorScheme();
	const [loaded] = useFonts({
		SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
	});

	useEffect(() => {
		if (loaded) {
			SplashScreen.hideAsync();
		}
	}, [loaded]);

	if (!loaded) {
		return null;
	}

	return (
		<ThemeProvider value={navigationTheme(colorScheme === "dark" ? "dark" : "light")}>
			<QueryClientProvider client={queryClient}>
				<Stack>
					<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
					<Stack.Screen name="dataprotectionpolicy" options={{ title: "Datenschutz", headerBackTitle: "Zurück", headerTransparent: false, headerShadowVisible: true }} />
					<Stack.Screen name="+not-found" />
				</Stack>
			</QueryClientProvider>
		</ThemeProvider>
	);
}
