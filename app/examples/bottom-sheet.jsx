import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BottomSheetExample = () => {
    const router = useRouter();

    const handleOpenBottomSheet = () => {
        router.push('/examples/bottom-sheet-content');
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style='auto' />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Bottom Sheet Example</Text>
            </View>

            <View style={styles.content}>
                <TouchableOpacity style={styles.button} onPress={handleOpenBottomSheet}>
                    <Text style={styles.buttonText}>Open Bottom Sheet</Text>
                </TouchableOpacity>

                <Text style={styles.description}>
                    This example demonstrates the PageBottomSheetContainer component, which uses NavigationBottomSheet
                    internally. The bottom sheet will open as a modal screen.
                </Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    backButton: {
        marginRight: 16,
    },
    backButtonText: {
        color: '#007AFF',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        marginVertical: 20,
        paddingHorizontal: 24,
        paddingVertical: 12,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    container: {
        backgroundColor: '#fff',
        flex: 1,
    },
    content: {
        alignItems: 'center',
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 40,
    },
    description: {
        lineHeight: 22,
        marginTop: 20,
        textAlign: 'center',
    },
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        padding: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default BottomSheetExample;
