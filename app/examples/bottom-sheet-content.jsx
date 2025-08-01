import { PageBottomSheetContainer } from '@components/BottomSheets';
import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { NAVIGATION_BOTTOM_SHEET_NAV_OPTIONS } from '../../components/BottomSheets/constants';

const BottomSheetContent = () => {
    const handleDismiss = () => {
        router.back();
    };

    return (
        <PageBottomSheetContainer onDismiss={handleDismiss}>
            <View style={styles.bottomSheetContent}>
                <Text style={styles.bottomSheetTitle}>Half-Height Bottom Sheet</Text>
                <Text style={styles.bottomSheetDescription}>
                    This is a bottom sheet that slides up from the bottom of the screen and takes up only half of the
                    screen height.
                </Text>
                <Text style={styles.bottomSheetDescription}>
                    It can be dismissed by pressing the X button or by tapping outside of it.
                </Text>

                <TouchableOpacity style={[styles.button, styles.bottomSheetButton]} onPress={handleDismiss}>
                    <Text style={styles.buttonText}>Close Bottom Sheet</Text>
                </TouchableOpacity>
            </View>
        </PageBottomSheetContainer>
    );
};

export default BottomSheetContent;

// Set navigation options to make it appear as a modal
BottomSheetContent.navigationOptions = NAVIGATION_BOTTOM_SHEET_NAV_OPTIONS;

const styles = StyleSheet.create(() => ({
    bottomSheetButton: {
        alignSelf: 'center',
        marginTop: 20,
    },
    bottomSheetContent: {
        padding: 20,
        paddingTop: 40,
    },
    bottomSheetDescription: {
        lineHeight: 22,
        marginBottom: 20,
    },
    bottomSheetTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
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
}));
