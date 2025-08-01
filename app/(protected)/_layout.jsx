import { useAuthStore } from '@lib';
import { Redirect, Stack } from 'expo-router';
import 'react-native-reanimated';
import 'react-native-unistyles';

const ProtectedLayout = () => {
    const isAuthenticated = useAuthStore((state) => !!state.token);

    if (!isAuthenticated) {
        return <Redirect href='/login' />;
    }

    return (
        <Stack>
            <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
        </Stack>
    );
};

export default ProtectedLayout;
