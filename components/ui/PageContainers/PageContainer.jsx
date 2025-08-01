import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const PageContainer = ({ children }) => {
    return <View style={styles.wrapper}>{children}</View>;
};

export default PageContainer;

const styles = StyleSheet.create((theme, rt) => ({
    wrapper: {
        flex: 1,
        paddingTop: rt.insets.top,
    },
}));
