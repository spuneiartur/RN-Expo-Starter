import Lottie from 'lottie-react-native';
import { useMemo } from 'react';

// TODO: test this
const LottiePlayer = ({ size, style, ...restProps }) => {
    const innerStyle = useMemo(() => {
        return {
            width: size,
            height: size,
        };
    }, [size]);

    const styles = style ? [style, innerStyle] : innerStyle;

    return <Lottie renderMode='AUTOMATIC' style={styles} {...restProps} />;
};

export default LottiePlayer;
