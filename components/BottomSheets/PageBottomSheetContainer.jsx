import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import NavigationBottomSheet from './NavigationBottomSheet';

const hitSlop = {
    top: 12,
    bottom: 12,
    left: 12,
    right: 12,
};

const PageBottomSheetContainer = ({ style, onDismiss, children }) => {
    return (
        <NavigationBottomSheet style={style ? [styles.container, style] : styles.container} onDismiss={onDismiss}>
            <TouchableOpacity hitSlop={hitSlop} style={styles.dismissWrapper} onPress={onDismiss}>
                <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
            {children}
        </NavigationBottomSheet>
    );
};

export default PageBottomSheetContainer;

const styles = StyleSheet.create(() => ({
    container: {
        height: '50%',
        maxHeight: '50%',
    },
    dismissWrapper: {
        zIndex: 10,
        position: 'absolute',
        top: 16,
        right: 16,
    },
    closeText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
}));
