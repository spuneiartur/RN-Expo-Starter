import { ThemedText } from '@components';
import useTheme from '@hooks/useTheme';
import { TouchableOpacity, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const ThemeToggle = () => {
    const { toggleTheme, themeName } = useTheme();

    return (
        <TouchableOpacity
            onPress={toggleTheme}
            style={[styles.container, { backgroundColor: themeName === 'light' ? '#333' : '#f1f1f1' }]}>
            <View style={styles.iconContainer}>
                {themeName === 'light' ? (
                    <View style={styles.moon}>
                        <View style={styles.moonCrater} />
                        <View style={[styles.moonCrater, { top: 10, left: 18 }]} />
                        <View style={[styles.moonCrater, { top: 18, left: 10 }]} />
                    </View>
                ) : (
                    <View style={styles.sun}>
                        {[...Array(8)].map((_, i) => (
                            <View key={i} style={[styles.sunRay, { transform: [{ rotate: `${i * 45}deg` }] }]} />
                        ))}
                    </View>
                )}
            </View>
            <ThemedText style={[styles.text, { color: themeName === 'light' ? '#fff' : '#333' }]}>
                {themeName === 'light' ? 'Dark' : 'Light'} Mode
            </ThemedText>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create(() => ({
    container: {
        alignItems: 'center',
        alignSelf: 'center',
        borderRadius: 20,
        flexDirection: 'row',
        padding: 10,
    },
    iconContainer: {
        alignItems: 'center',
        height: 24,
        justifyContent: 'center',
        width: 24,
    },
    moon: {
        backgroundColor: '#E1E1E1',
        borderRadius: 8,
        height: 16,
        width: 16,
    },
    moonCrater: {
        backgroundColor: '#CCCCCC',
        borderRadius: 2,
        height: 4,
        left: 6,
        position: 'absolute',
        top: 4,
        width: 4,
    },
    sun: {
        alignItems: 'center',
        backgroundColor: '#FFD700',
        borderRadius: 8,
        height: 16,
        justifyContent: 'center',
        width: 16,
    },
    sunRay: {
        backgroundColor: '#FFD700',
        height: 2,
        left: -5,
        position: 'absolute',
        top: 7,
        width: 10,
    },
    text: {
        fontWeight: '500',
        marginLeft: 8,
    },
}));

export default ThemeToggle;
