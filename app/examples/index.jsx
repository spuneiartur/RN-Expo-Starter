import { ThemedText } from '@components';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Example component data
const examples = [
    {
        id: 'form-example',
        title: 'Form Example',
        description: 'A form with validation and submission handling',
        tags: ['Forms', 'Validation'],
    },
    {
        id: 'bottom-sheet',
        title: 'Bottom Sheet',
        description: 'A half-height modal that slides up from the bottom',
        tags: ['Modal', 'Navigation'],
    },
    {
        id: 'lottie-player',
        title: 'Lottie Animations',
        description: 'Animated vector graphics with Lottie',
        tags: ['Animation'],
    },
    {
        id: 'carousel',
        title: 'Carousel',
        description: 'Horizontal scrolling image carousel with pagination',
        tags: ['Lists', 'Images'],
    },
    {
        id: 'input-components',
        title: 'Input Components',
        description: 'Custom input components with validation',
        tags: ['Inputs', 'Validation'],
    },
];

const ExamplesIndexScreen = () => {
    const router = useRouter();

    const navigateToExample = (id) => {
        router.push(`/examples/${id}`);
    };

    const renderExampleItem = (example) => (
        <TouchableOpacity key={example.id} style={styles.exampleCard} onPress={() => navigateToExample(example.id)}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{example.title}</Text>
            </View>
            <Text style={styles.cardDescription}>{example.description}</Text>
            <View style={styles.tagContainer}>
                {example.tags.map((tag) => (
                    <View key={tag} style={styles.tag}>
                        <Text style={styles.tagText}>{tag}</Text>
                    </View>
                ))}
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar style='auto' />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Component Examples</Text>
            </View>

            <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
                <ThemedText style={styles.description}>
                    Explore various component examples to test and showcase functionality
                </ThemedText>

                <View style={styles.examplesGrid}>{examples.map(renderExampleItem)}</View>
            </ScrollView>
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
    cardDescription: {
        color: '#666',
        fontSize: 14,
        marginBottom: 12,
    },
    cardHeader: {
        marginBottom: 8,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
    },
    container: {
        flex: 1,
    },
    contentContainer: {
        padding: 16,
    },
    description: {
        fontSize: 16,
        lineHeight: 22,
        marginBottom: 24,
        textAlign: 'center',
    },
    exampleCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        elevation: 2,
        marginBottom: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        width: '100%',
    },
    examplesGrid: {
        width: '100%',
    },
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        padding: 16,
    },
    safeArea: {
        backgroundColor: '#f8f8f8',
        flex: 1,
    },
    tag: {
        backgroundColor: '#E1F5FE',
        borderRadius: 12,
        marginRight: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },
    tagContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    tagText: {
        color: '#0288D1',
        fontSize: 12,
        fontWeight: '500',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default ExamplesIndexScreen;
