import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import Debug from './Debug';

const Form = ({ children, style, debug, ...props }) => {
    const isProduction = process.env.NODE_ENV === 'production';
    const showDebug = debug && !isProduction;

    return (
        <View style={[styles.container, style]} {...props}>
            {children}
            {showDebug && <Debug />}
        </View>
    );
};

const styles = StyleSheet.create(() => ({
    container: {
        width: '100%',
    },
}));

export default Form;
