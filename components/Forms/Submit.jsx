import { ButtonPrimary } from '@components/ui/Buttons';
import { useFormContext } from 'react-hook-form';
import { ActivityIndicator } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const Submit = ({ children, title, isLoading, style, ...props }) => {
    const {
        formState: { isSubmitting },
        submitForm,
    } = useFormContext();

    const loading = isLoading || isSubmitting;
    const buttonText = title || children;

    return (
        <ButtonPrimary
            title={buttonText}
            onPress={submitForm}
            style={[styles.button, style]}
            disabled={loading}
            Right={<ActivityIndicator size='small' color='#ffffff' style={styles.spinner} />}
            {...props}>
            Submit
        </ButtonPrimary>
    );
};

const styles = StyleSheet.create(() => ({
    button: {
        marginTop: 16,
    },
    spinner: {
        marginLeft: 8,
    },
}));

export default Submit;
