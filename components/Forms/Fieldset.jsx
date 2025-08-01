import { useFormContext } from 'react-hook-form';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const Fieldset = ({ label, help, name, children }) => {
    const {
        formState: { errors, touchedFields, isSubmitted },
    } = useFormContext();

    const hasError = (touchedFields?.[name] || isSubmitted) && errors?.[name];
    const errorMessage = hasError ? errors[name]?.message : null;

    return (
        <View style={styles.container}>
            {label && (
                <Text type='label' style={styles.label}>
                    {label}
                </Text>
            )}
            {children}
            <Text type='help' style={[styles.help, hasError && styles.error]}>
                {errorMessage || help || ' '}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create(() => ({
    container: {
        marginBottom: 16,
        width: '100%',
    },
    label: {
        marginBottom: 4,
    },
    help: {
        marginTop: 4,
        fontSize: 12,
    },
    error: {
        color: 'red',
    },
}));

export default Fieldset;
