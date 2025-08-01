import { ThemedText } from '@components';
import { useEffect } from 'react';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export default function HelloWave() {
    const rotationAnimation = useSharedValue(0);
    const { theme: styles } = useUnistyles(stylesheet);

    useEffect(() => {
        rotationAnimation.value = withRepeat(
            withSequence(withTiming(25, { duration: 150 }), withTiming(0, { duration: 150 })),
            4, // Run the animation 4 times
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotationAnimation.value}deg` }],
    }));

    return (
        <Animated.View style={animatedStyle}>
            <ThemedText style={styles.text}>Hello World!</ThemedText>
        </Animated.View>
    );
}

const stylesheet = StyleSheet.create((theme) => ({
    text: {
        fontSize: 28,
        lineHeight: theme.typography.lineHeight.xl,
        marginTop: -6,
    },
}));
