import { ThemedText } from '@components';
import { ButtonPrimary } from '@components/ui/Buttons';
import { login } from 'api/auth';
import { router } from 'expo-router';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export default function NotFoundScreen() {
    const username = 'arthurspunei@gmail.com';
    const password = 'supersecretpassword';

    const handleLogin = async () => {
        const data = await login(username, password);
        if (data) {
            console.log('Login successful');
            router.push('/');
        } else {
            console.log('Login failed');
        }
    };
    return (
        <View style={styles.container}>
            <ThemedText type='title'>Login Page</ThemedText>
            <ThemedText type='subtitle'>Welcome!</ThemedText>
            <ButtonPrimary onPress={handleLogin}>Login!</ButtonPrimary>
        </View>
    );
}

const styles = StyleSheet.create((theme) => ({
    container: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
        padding: theme.spacing.lg,
    },
    link: {
        marginTop: theme.spacing.md,
        paddingVertical: theme.spacing.md,
    },
}));
