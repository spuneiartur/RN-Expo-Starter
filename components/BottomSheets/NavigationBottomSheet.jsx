import { usePreventRemove } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue, useSharedValue, withTiming } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';
import ContainerBlur from '../Blurs/ContainerBlur';

const NavigationBottomSheet = ({ children, style, onDismiss }) => {
    const navigation = useNavigation();

    const didMount = useRef(false);

    const sharedValue = useSharedValue(false);
    const height = useSharedValue(0);
    const progress = useDerivedValue(() => withTiming(sharedValue.value ? 0 : 1, { duration: 300 }));

    usePreventRemove(true, ({ data }) => {
        sharedValue.value = false;
        setTimeout(() => {
            navigation.dispatch(data.action);
        }, 150);
    });

    const sheetStyle = useAnimatedStyle(() => ({
        zIndex: 1,
        transform: [{ translateY: progress.value * 2 * height.value }],
    }));

    const backdropStyle = useAnimatedStyle(() => ({
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: 1 - progress.value,
    }));

    const innerOnClose = () => {
        sharedValue.value = false;
        onDismiss?.();
    };

    const onLayout = useCallback((e) => {
        const maybeHeight = e.nativeEvent.layout.height;
        if (maybeHeight > 0) {
            height.value = maybeHeight;
        }
    }, []);

    useEffect(() => {
        const unsubscribe = navigation.addListener('transitionStart', () => {
            if (!didMount.current) {
                sharedValue.value = true;
            }
            didMount.current = true;
        });
        return () => {
            unsubscribe();
        };
    }, [navigation]);

    return (
        <View style={styles.container}>
            <Animated.View style={backdropStyle}>
                <ContainerBlur blurType='light' style={styles.blurView}>
                    <TouchableOpacity style={styles.touchableArea} onPress={innerOnClose} disabled={!onDismiss} />
                </ContainerBlur>
            </Animated.View>
            <Animated.View style={sheetStyle} onLayout={onLayout}>
                <View style={style ? [styles.wrapper, style] : styles.wrapper}>{children}</View>
            </Animated.View>
        </View>
    );
};

export default NavigationBottomSheet;

const styles = StyleSheet.create((_theme, rt) => ({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 16,
    },
    blurView: {
        flex: 1,
    },
    touchableArea: {
        flex: 1,
    },
    wrapper: {
        zIndex: 10,
        justifyContent: 'flex-end',
        maxHeight: Math.max(rt.screen.height, rt.screen.width) - rt.insets.top - 24,
        overflow: 'hidden',
        backgroundColor: 'white',
    },
}));
