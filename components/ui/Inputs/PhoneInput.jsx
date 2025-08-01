import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const PhoneInput = ({ label, error, helperText, countryCode = '+1', onPressCountryCode, ...props }) => {
    // Create a Left component to display country code
    // const CountryCodeComponent = (
    //     <TouchableOpacity style={styles.countryCode} onPress={onPressCountryCode} disabled={!onPressCountryCode}>
    //         <Text style={styles.countryCodeText}>{countryCode}</Text>
    //         {onPressCountryCode && <IconSymbol name='chevron.right' size={16} color='#6B7280' />}
    //     </TouchableOpacity>
    // );

    return (
        <View style={styles.wrapper}>
            {/* {label && <Text style={styles.label}>{label}</Text>} */}
            {/* <_Input error={!!error} keyboardType='phone-pad' {...props} /> */}
            {/* {(error || helperText) && (
                <Text style={[styles.helperText, error && styles.errorText]}>{error || helperText}</Text>
            )} */}
        </View>
    );
};

export default PhoneInput;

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
    countryCode: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: theme.spacing.sm,
        borderRightWidth: 1,
        borderRightColor: theme.colors.gray200,
        marginRight: theme.spacing.sm,
    },
    countryCodeText: {
        fontSize: 16,
        color: theme.colors.textPrimary,
        marginRight: theme.spacing.xs,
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
