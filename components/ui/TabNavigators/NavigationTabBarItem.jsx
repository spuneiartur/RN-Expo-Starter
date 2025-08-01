import { router } from 'expo-router';
import { useCallback } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const NavigationTabBarItem = ({ route, index, descriptors, state, navigation }) => {
    const isSelected = state.index === index;

    const onPress = useCallback(() => {
        const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
        });

        if (!isSelected && !event.defaultPrevented) {
            // Use Expo Router for navigation
            // For tab navigation in Expo Router, we need to handle paths differently
            // If it's a group path, we need to ensure proper navigation
            let path = route.name;

            // Handle special cases or transformations if needed
            if (path === 'index') {
                // For the 'index' route, we navigate to the root of this tab group
                path = '/';
            }

            router.navigate(path);
        }
    }, [navigation, route, isSelected]);

    const { options } = descriptors[route.key];
    const fallbackLabel = options.title ?? route.name ?? 'Unknown';
    const label =
        options.tabBarLabel !== undefined && typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : fallbackLabel;

    const Icon = options.tabBarIcon;

    return (
        <TouchableOpacity
            key={route.name}
            accessibilityState={isSelected ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            style={styles.button}>
            {Icon &&
                Icon({
                    color: isSelected ? '#5061FF' : '#94A3B8',
                    size: 24,
                })}
            <Text style={[styles.buttonText, isSelected ? styles.buttonTextSelected : null]}>{label}</Text>
        </TouchableOpacity>
    );
};

export default NavigationTabBarItem;

const styles = StyleSheet.create((_theme, rt) => ({
    button: {
        paddingBottom: rt.insets.bottom,
        paddingTop: 10,
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        gap: 4,
    },
    buttonText: {
        color: '#94A3B8',
        fontSize: 12,
        textAlign: 'center',
    },
    buttonTextSelected: {
        color: '#5061FF',
        fontWeight: '500',
    },
}));
