import { ThemedText } from '@components';
import { Field, Form, HookForm, Submit } from '@components/Forms';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Yup from 'yup';

// Example validation schema and initial values
const validationSchema = Yup.object().shape({
    email: Yup.string().email('Must be a valid email').required('Email is required'),
    message: Yup.string().required('Message is required'),
});

const initialValues = {
    email: '',
    message: '',
};

const FormExampleScreen = () => {
    const router = useRouter();
    const handleSubmit = (values, methods) => {
        console.log('Form submitted with values:', values);
        methods.reset();
        // Add your submission logic here
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar style='auto' />
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Form Example</Text>
            </View>

            <ScrollView style={styles.scrollContainer}>
                <View style={styles.container}>
                    <ThemedText style={styles.description}>
                        This is a sample form built with React Hook Form and Yup validation
                    </ThemedText>
                    <HookForm validationSchema={validationSchema} initialValues={initialValues} onSubmit={handleSubmit}>
                        <Form style={styles.form} debug={true}>
                            <Field
                                as={TextInput}
                                name='email'
                                label='Email Address'
                                help='Enter your email address'
                                placeholder='you@example.com'
                                keyboardType='email-address'
                                autoCapitalize='none'
                                autoCorrect={false}
                            />

                            <Field
                                as={TextInput}
                                name='message'
                                label='Message'
                                help='Enter your message'
                                placeholder='Your message here'
                                multiline
                                numberOfLines={4}
                                style={styles.textArea}
                            />

                            <Submit title='Submit Form' />
                        </Form>
                    </HookForm>
                </View>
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
    container: {
        gap: 16,
        padding: 16,
    },
    description: {
        lineHeight: 22,
        marginBottom: 20,
    },
    form: {
        gap: 8,
    },
    header: {
        alignItems: 'center',
        flexDirection: 'row',
        padding: 16,
    },
    safeArea: {
        backgroundColor: '#fff',
        flex: 1,
    },
    scrollContainer: {
        flex: 1,
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: 'top',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default FormExampleScreen;
