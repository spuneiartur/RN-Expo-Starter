import { ThemedText } from '@components';
import { useFormContext, useWatch } from 'react-hook-form';
import { ScrollView } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const Debug = () => {
    const { control, formState } = useFormContext();
    const values = useWatch({ control });

    // Full form state debug object
    const debugValues = {
        values,
        errors: formState.errors,
        touchedFields: formState.touchedFields,
        dirtyFields: formState.dirtyFields,
        isSubmitting: formState.isSubmitting,
        isValid: formState.isValid,
    };

    return (
        <ScrollView style={styles.container}>
            <ThemedText style={styles.text}>{JSON.stringify(debugValues, null, 2)}</ThemedText>
        </ScrollView>
    );
};

const styles = StyleSheet.create(() => ({
    container: {
        marginTop: 20,
        padding: 12,
        backgroundColor: '#FFEBEE',
        borderRadius: 8,
        maxHeight: 200,
    },
    text: {
        fontFamily: 'SpaceMono',
        fontSize: 12,
    },
}));

export default Debug;
