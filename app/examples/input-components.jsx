import { PhoneInput, TextInput, TextRichInput } from '@components/ui/Inputs';
import { PageContainer } from '@components/ui/PageContainers';
import { ScrollView, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const InputComponentsExample = () => {
    return (
        <PageContainer>
            <ScrollView style={styles.container}>
                <View style={styles.content}>
                    {/* Basic Text Input */}
                    <TextInput label='Name' placeholder='Enter your name' />

                    {/* Text Input with Error */}
                    <TextInput
                        label='Email'
                        placeholder='Enter your email'
                        error='Please enter a valid email address'
                    />

                    {/* Text Input with Helper Text */}
                    <TextInput
                        label='Username'
                        placeholder='Choose a username'
                        helperText='Username must be at least 3 characters'
                    />

                    {/* Rich Text Input */}
                    <TextRichInput label='Bio' placeholder='Tell us about yourself' height={100} />

                    {/* Phone Input */}
                    <PhoneInput
                        label='Phone Number'
                        placeholder='Enter your phone number'
                        countryCode='+1'
                        onPressCountryCode={() => alert('Select country code')}
                    />
                </View>
            </ScrollView>
        </PageContainer>
    );
};

export default InputComponentsExample;

const styles = StyleSheet.create((theme, rt) => ({
    container: {
        flex: 1,
        marginTop: rt.insets.top,
    },
    content: {
        padding: theme.spacing.lg,
        flex: 1,
        paddingTop: theme.spacing.md,
    },
}));
