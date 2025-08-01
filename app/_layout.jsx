import { useAuthStore } from '@lib';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import { useEffect } from 'react';
import 'react-native-reanimated';
import 'react-native-unistyles';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
    const hydrated = useAuthStore?.persist?.hasHydrated();
    const [loaded] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    });

    // Hide splash screen when ready
    useEffect(() => {
        if (loaded && hydrated) {
            SplashScreen.hideAsync();
        }
    }, [loaded, hydrated]);

    if (!loaded && !hydrated) {
        return null;
    }

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: 'none',
            }}
        />
    );
};

export default RootLayout;
