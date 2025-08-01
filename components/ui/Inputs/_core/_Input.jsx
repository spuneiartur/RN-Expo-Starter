import { TextInput, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const _Input = ({ label, error, Left, Right, containerStyle, inputStyle, ...props }) => {
    return (
        <View style={[styles.container, containerStyle]}>
            {Left}
            <TextInput
                style={[styles.input, inputStyle, error && styles.inputError]}
                placeholderTextColor={'#A0A0A0'}
                {...props}
            />
            {Right}
        </View>
    );
};

export default _Input;

const styles = StyleSheet.create((theme) => ({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.gray200,
        borderRadius: 8,
        paddingHorizontal: theme.spacing.md,
        height: 48,
        backgroundColor: theme.colors.white,
    },
    input: {
        flex: 1,
        height: '100%',
        color: theme.colors.textPrimary,
        fontSize: 16,
    },
    inputError: {
        borderColor: theme.colors.danger500,
    },
}));
