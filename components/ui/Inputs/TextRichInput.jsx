import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import _Input from './_core/_Input';

const TextRichInput = ({ label, error, helperText, height = 120, ...props }) => {
    return (
        <View style={styles.wrapper}>
            {label && <Text style={styles.label}>{label}</Text>}
            <_Input
                error={!!error}
                multiline={true}
                textAlignVertical='top'
                containerStyle={{ height, paddingVertical: 12 }}
                {...props}
            />
            {(error || helperText) && (
                <Text style={[styles.helperText, error && styles.errorText]}>{error || helperText}</Text>
            )}
        </View>
    );
};

export default TextRichInput;

const styles = StyleSheet.create((theme) => ({
    wrapper: {
        marginBottom: theme.spacing.md,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: theme.colors.textPrimary,
        marginBottom: theme.spacing.xs,
    },
    helperText: {
        fontSize: 12,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
    errorText: {
        color: theme.colors.danger500,
    },
}));
