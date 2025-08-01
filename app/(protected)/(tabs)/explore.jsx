import { ButtonPrimary } from '@components/ui/Buttons';
import { PageContainer } from '@components/ui/PageContainers';
import { useAuthStore } from '@lib';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export default function TabTwoScreen() {
    const logout = useAuthStore((state) => state.logout);
    return (
        <PageContainer>
            <View style={styles.container}>
                <Text>Tab Two</Text>
                <ButtonPrimary onPress={logout}>Logouts</ButtonPrimary>
            </View>
        </PageContainer>
    );
}

const styles = StyleSheet.create(() => ({
    container: {
        flex: 1,
    },
}));
