import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import _Button from './_core/_Button';

const ButtonPrimary = ({ Left, children, Right, disabled, ...props }) => {
    return (
        <_Button style={styles.container(!!disabled)} disabled={disabled} {...props}>
            {Left}
            <Text style={styles.text}>{children}</Text>
            {Right}
        </_Button>
    );
};

export default ButtonPrimary;

const styles = StyleSheet.create((theme) => ({
    container: (isDisabled) => ({
        flexDirection: 'row',
        alignSelf: 'stretch',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: isDisabled ? theme.colors.neutral : theme.colors.btnPrimary,
        height: 52,
        borderRadius: 26,
        paddingHorizontal: theme.spacing.xl,
        gap: theme.spacing.sm,
    }),
    text: {
        color: theme.colors.btnPrimaryText,
        textAlign: 'center',
        fontFamily: theme.typography.fontFamily.medium,
        fontSize: theme.typography.fontSize.md,
    },
}));
