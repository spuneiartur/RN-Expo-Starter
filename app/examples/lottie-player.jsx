import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottiePlayer from '../../components/LottiePlayer';

const LottieExample = () => {
    const router = useRouter();
    const [isPlaying, setIsPlaying] = useState(false);
    const animationRef = useRef(null);

    const handlePlayAnimation = () => {
        if (isPlaying) {
            animationRef.current?.pause();
        } else {
            animationRef.current?.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style='auto' />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Lottie Animation Example</Text>
            </View>
            <View style={styles.content}>
                <LottiePlayer
                    ref={animationRef}
                    source={require('../../assets/animations/loading-airplane.json')}
                    style={styles.animation}
                    size={200}
                    autoPlay={false}
                    loop={true}
                />
                <TouchableOpacity style={styles.button} onPress={handlePlayAnimation}>
                    <Text style={styles.buttonText}>{isPlaying ? 'Pause Animation' : 'Play Animation'}</Text>
                </TouchableOpacity>
                <Text style={styles.description}>
                    This example demonstrates the LottiePlayer component, which wraps the lottie-react-native library to
                    provide a simpler API for playing animations.
                </Text>
                <View style={styles.sizesContainer}>
                    <Text style={styles.sizesTitle}>Different Sizes:</Text>
                    <View style={styles.sizesRow}>
                        <LottiePlayer
                            source={require('../../assets/animations/loading-airplane.json')}
                            style={styles.animation}
                            size={50}
                            autoPlay
                            loop
                        />
                        <LottiePlayer
                            source={require('../../assets/animations/loading-airplane.json')}
                            style={styles.animation}
                            size={100}
                            autoPlay
                            loop
                        />
                        <LottiePlayer
                            source={require('../../assets/animations/loading-airplane.json')}
                            size={150}
                            autoPlay
                            loop
                        />
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    animation: {
        marginBottom: 20,
    },
    backButton: {
        marginRight: 16,
    },
    backButtonText: {
        color: '#007AFF',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        marginVertical: 20,
        paddingHorizontal: 24,
        paddingVertical: 12,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    container: {
        backgroundColor: '#fff',
        flex: 1,
    },
    content: {
        alignItems: 'center',
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    description: {
        lineHeight: 22,
        marginTop: 20,
        textAlign: 'center',
    },
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        padding: 16,
    },
    sizesContainer: {
        marginTop: 40,
        width: '100%',
    },
    sizesRow: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    sizesTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default LottieExample;
