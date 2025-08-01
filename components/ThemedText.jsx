import { Text } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const ThemedText = ({ children, type = 'default', style, ...props }) => {
    return (
        <Text
            style={[
                type === 'default' ? styles.default : undefined,
                type === 'title' ? styles.title : undefined,
                type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
                type === 'subtitle' ? styles.subtitle : undefined,
                type === 'link' ? styles.link : undefined,
                type === 'heading1' ? styles.heading1 : undefined,
                type === 'heading2' ? styles.heading2 : undefined,
                type === 'heading3' ? styles.heading3 : undefined,
                type === 'caption' ? styles.caption : undefined,
                type === 'overline' ? styles.overline : undefined,
                style,
            ]}
            {...props}>
            {children}
        </Text>
    );
};
export default ThemedText;

const styles = StyleSheet.create((theme) => ({
    // Core text styles that map to our typography system
    default: {
        ...theme.typography.textStyles.body1,
        color: theme.colors.text,
    },
    defaultSemiBold: {
        ...theme.typography.textStyles.body1,
        fontWeight: theme.typography.fontWeight.semiBold,
        color: theme.colors.text,
    },
    heading1: {
        ...theme.typography.textStyles.h1,
        color: theme.colors.text,
    },
    heading2: {
        ...theme.typography.textStyles.h2,
        color: theme.colors.text,
    },
    heading3: {
        ...theme.typography.textStyles.h3,
        color: theme.colors.text,
    },
    title: {
        ...theme.typography.textStyles.h2,
        color: theme.colors.text,
    },
    subtitle: {
        ...theme.typography.textStyles.subtitle1,
        color: theme.colors.text,
    },
    link: {
        ...theme.typography.textStyles.body1,
        color: theme.colors.primary,
        textDecorationLine: 'underline',
    },
    caption: {
        ...theme.typography.textStyles.caption,
        color: theme.colors.textSecondary,
    },
    overline: {
        ...theme.typography.textStyles.overline,
        color: theme.colors.textSecondary,
    },
}));
