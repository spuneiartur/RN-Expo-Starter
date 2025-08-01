import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';
import { View } from 'react-native';

// TODO: test this
const HookForm = ({ children, initialValues, validationSchema, onSubmit }) => {
    const methods = useForm({
        resolver: yupResolver(validationSchema),
        defaultValues: initialValues,
    });

    // Function to mark all fields as touched
    const markAllFieldsTouched = () => {
        const values = methods.getValues(); // Get all registered fields
        Object.keys(values).forEach((field) => {
            methods.setValue(field, values[field], { shouldTouch: true });
        });
    };

    const handleSubmit = async (data) => {
        await onSubmit(data, methods);
    };

    const handleFail = async () => {
        markAllFieldsTouched();
    };

    const submitForm = () => {
        methods.handleSubmit(handleSubmit, handleFail)();
    };

    // Add submitForm to methods so it can be called from Submit component or parent
    methods.submitForm = submitForm;

    return (
        <FormProvider {...methods}>
            <View>{children}</View>
        </FormProvider>
    );
};

export default HookForm;
