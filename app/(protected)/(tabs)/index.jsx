import { HelloWave, ThemedText, ThemeToggle } from '@components';
import { ButtonPrimary } from '@components/ui/Buttons';
import { PageContainer } from '@components/ui/PageContainers';
import { AxiosAuth } from '@lib';
import { logout } from 'api/auth';
import { router } from 'expo-router';
import { Platform, ScrollView, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const HomeScreen = () => {
    const onSecureApiRequest = async () => {
        try {
            const res = await AxiosAuth.get('/admin/documents');
            console.log(res);
        } catch (error) {
            console.error('Error making secure API request:', error);
        }
    };

    return (
        <PageContainer>
            <ScrollView style={styles.container}>
                <View style={styles.titleContainer}>
                    <ThemedText type='title'>Welcome!</ThemedText>
                    <HelloWave />
                </View>
                <View style={styles.stepContainer}>
                    <ThemedText type='subtitle'>Step 1: Try it</ThemedText>
                    <ThemedText>
                        <ThemedText type='defaultSemiBold'>
                            {Platform.select({
                                ios: 'cmd + d',
                                android: 'cmd + m',
                                web: 'F12',
                            })}
                        </ThemedText>{' '}
                        to open developer tools.
                    </ThemedText>
                </View>
                <View style={styles.stepContainer}>
                    <ThemedText type='subtitle'>Step 2: Explore</ThemedText>
                    <ThemedText>
                        Tap the Explore tab to learn more about what&apos;s included in this starter app.
                    </ThemedText>
                </View>
                <View style={styles.stepContainer}>
                    <ThemedText type='subtitle'>Step 3: Get a fresh start</ThemedText>
                    <ThemedText>
                        When you&apos;re ready, run{' '}
                        <ThemedText type='defaultSemiBold'>npm run reset-project</ThemedText> to get a fresh{' '}
                        <ThemedText type='defaultSemiBold'>app</ThemedText> directory. This will move the current{' '}
                        <ThemedText type='defaultSemiBold'>app</ThemedText> to{' '}
                        <ThemedText type='defaultSemiBold'>app-example</ThemedText>.
                    </ThemedText>
                </View>

                {/* Unistyles example section */}
                <View style={[styles.stepContainer, { marginTop: 16 }]}>
                    <ThemedText type='subtitle'>Unistyles Demo</ThemedText>
                    <ThemedText>Below are buttons styled with react-native-unistyles:</ThemedText>
                    <View style={styles.buttonRow}>
                        <ButtonPrimary onPress={logout}>Logout!</ButtonPrimary>
                        <ButtonPrimary onPress={onSecureApiRequest}>Make a request to a protected route</ButtonPrimary>
                        <ButtonPrimary
                            onPress={() => {
                                router.push('/examples');
                            }}>
                            View All Examples
                        </ButtonPrimary>
                    </View>

                    <ButtonPrimary title='Disabled Button' disabled onPress={() => {}}>
                        Disabled button
                    </ButtonPrimary>

                    {/* Theme Toggle Button */}
                    <View style={styles.themeToggleContainer}>
                        <ThemedText>Switch between light and dark mode:</ThemedText>
                        <ThemeToggle />
                    </View>
                </View>
            </ScrollView>
        </PageContainer>
    );
};

export default HomeScreen;

const styles = StyleSheet.create((theme) => ({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.md,
    },
    stepContainer: {
        gap: theme.spacing.xs,
        marginBottom: theme.spacing.xs,
    },
    titleContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: theme.spacing.xs,
    },
    buttonRow: {
        justifyContent: 'space-around',
        marginVertical: theme.spacing.md,
        gap: theme.spacing.md,
    },
    themeToggleContainer: {
        alignItems: 'center',
        marginTop: theme.spacing.lg,
        gap: theme.spacing.sm,
    },
}));
