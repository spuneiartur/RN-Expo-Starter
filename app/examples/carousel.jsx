import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Carousel } from '../../components/Carousel';

// Sample data for the carousel
const carouselItems = [
    {
        id: '1',
        title: 'Item 1',
        text: 'Description for item 1',
        image: 'https://picsum.photos/id/10/200/300',
    },
    {
        id: '2',
        title: 'Item 2',
        text: 'Description for item 2',
        image: 'https://picsum.photos/id/20/200/300',
    },
    {
        id: '3',
        title: 'Item 3',
        text: 'Description for item 3',
        image: 'https://picsum.photos/id/30/200/300',
    },
    {
        id: '4',
        title: 'Item 4',
        text: 'Description for item 4',
        image: 'https://picsum.photos/id/40/200/300',
    },
    {
        id: '5',
        title: 'Item 5',
        text: 'Description for item 5',
        image: 'https://picsum.photos/id/50/200/300',
    },
];

const { width: windowWidth } = Dimensions.get('window');

const CarouselExample = () => {
    const router = useRouter();
    const [activeIndex, setActiveIndex] = useState(0);

    const renderItem = ({ item }) => {
        return (
            <View style={styles.carouselItem}>
                <Image source={{ uri: item.image }} style={styles.carouselImage} />
                <View style={styles.carouselContent}>
                    <Text style={styles.carouselTitle}>{item.title}</Text>
                    <Text style={styles.carouselText}>{item.text}</Text>
                </View>
            </View>
        );
    };

    // Handle scroll events to track the active item
    const handleViewableItemsChanged = ({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setActiveIndex(viewableItems[0].index);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style='auto' />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Carousel Example</Text>
            </View>

            <View style={styles.content}>
                <Text style={styles.description}>
                    This example demonstrates the Carousel component, which provides a simple horizontal scrolling list.
                </Text>

                <View style={styles.carouselContainer}>
                    <Carousel
                        data={carouselItems}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        style={styles.carousel}
                        onViewableItemsChanged={handleViewableItemsChanged}
                        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                    />

                    {/* Pagination dots */}
                    <View style={styles.paginationContainer}>
                        {carouselItems.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.paginationDot,
                                    index === activeIndex ? styles.paginationDotActive : null,
                                ]}
                            />
                        ))}
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    backButton: {
        marginRight: 16,
    },
    backButtonText: {
        color: '#007AFF',
        fontSize: 16,
    },
    carousel: {
        height: 250,
        width: '100%',
    },
    carouselContainer: {
        alignItems: 'center',
        marginTop: 20,
        width: '100%',
    },
    carouselContent: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        bottom: 0,
        left: 0,
        padding: 10,
        position: 'absolute',
        right: 0,
    },
    carouselImage: {
        borderRadius: 10,
        height: '100%',
        width: '100%',
    },
    carouselItem: {
        borderRadius: 10,
        height: 200,
        marginRight: 20,
        overflow: 'hidden',
        position: 'relative',
        width: windowWidth - 60, // Make each card slightly less than the screen width
    },
    carouselText: {
        color: 'white',
    },
    carouselTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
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
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 10,
    },
    paginationDot: {
        backgroundColor: '#D9D9D9',
        borderRadius: 4,
        height: 8,
        marginHorizontal: 4,
        width: 8,
    },
    paginationDotActive: {
        backgroundColor: '#007AFF',
        width: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default CarouselExample;
