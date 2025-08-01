import { BlurView } from 'expo-blur';
import { StyleSheet } from 'react-native-unistyles';

// TODO: test this
const BackgroundBlur = ({ style, blurType = 'light', blurAmount = 8, ...props }) => {
    return <BlurView style={[styles.container, style]} intensity={blurAmount} tint={blurType} {...props} />;
};

export default BackgroundBlur;

const styles = StyleSheet.create(() => ({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
}));
