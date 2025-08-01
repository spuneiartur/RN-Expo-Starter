import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import BackgroundBlur from './BackgroundBlur';

// TODO: test this
const ContainerBlur = ({ style, imageStyle, children, ...props }) => {
    return (
        <View style={style ? [styles.container, style] : styles.container}>
            <BackgroundBlur style={imageStyle} {...props} />
            {children}
        </View>
    );
};

export default ContainerBlur;

const styles = StyleSheet.create(() => ({
    container: {
        overflow: 'hidden',
    },
}));
