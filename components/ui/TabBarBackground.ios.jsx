import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export default function BlurTabBarBackground() {
    const { theme: styles } = useUnistyles(stylesheet);

    return (
        <BlurView
            // System chrome material automatically adapts to the system's theme
            // and matches the native tab bar appearance on iOS.
            tint='systemChromeMaterial'
            intensity={100}
            style={styles.absoluteFill}
        />
    );
}

export function useBottomTabOverflow() {
    const tabHeight = useBottomTabBarHeight();
    const { bottom } = useSafeAreaInsets();
    return tabHeight - bottom;
}

const stylesheet = StyleSheet.create(() => ({
    absoluteFill: {
        ...StyleSheet.absoluteFill,
    },
}));
