import { NavigationTabBarItem } from '@components/ui/TabNavigators';
import { useLayoutEffect } from 'react';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

const NavigationTabBar = (props) => {
    const { state } = props;

    // Calculate tab width dynamically - each tab takes equal width
    const getItemWidth = () => {
        return 100 / state.routes.length;
    };

    const indexSelected = useSharedValue(state.index);
    const itemWidth = getItemWidth();

    const animatedStyle = useAnimatedStyle(() => {
        return {
            position: 'absolute',
            top: 0,
            left: `${indexSelected.value * itemWidth}%`,
            width: `${itemWidth}%`,
            height: 3,
            backgroundColor: '#5061FF',
        };
    });

    useLayoutEffect(() => {
        indexSelected.value = withSpring(state.index, {
            duration: 350,
            dampingRatio: 0.75,
            stiffness: 80,
            overshootClamping: false,
            restDisplacementThreshold: 0.5,
            restSpeedThreshold: 2,
            reduceMotion: ReduceMotion.System,
        });
    }, [state.index]);

    return (
        <Animated.View style={styles.container}>
            <Animated.View style={animatedStyle} />
            {state.routes.map((route, index) => (
                <NavigationTabBarItem key={route.name} route={route} index={index} {...props} />
            ))}
        </Animated.View>
    );
};

const styles = StyleSheet.create(() => ({
    container: {
        backgroundColor: '#FFFFFF',
        borderTopColor: '#E2E8F0',
        borderTopWidth: 1,
        flexDirection: 'row',
    },
}));

export default NavigationTabBar;
