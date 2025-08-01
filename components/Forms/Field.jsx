import { Controller, useFormContext } from 'react-hook-form';
import Fieldset from './Fieldset';

const Field = ({ name, label, help, as: Component, ...props }) => {
    const { control } = useFormContext();

    // Render the field component with onChange, onBlur and value props
    const render = ({ field: { onChange, onBlur, value, ref } }) => {
        // For React Native, we need to explicitly handle text input changes
        const handleChange = (text) => {
            // Handle both direct text values and event objects
            const newValue = text && text.nativeEvent?.text !== undefined ? text.nativeEvent.texat : text;
            onChange(newValue);
        };

        return (
            <Component
                {...props}
                value={value}
                onChangeText={handleChange}
                onChange={handleChange} // Keep for compatibility with some components
                onBlur={onBlur}
                ref={ref}
            />
        );
    };

    // Show the field component without a fieldset when no label or help is provided
    if (!label && !help) {
        return <Controller name={name} control={control} render={render} />;
    }

    return (
        <Fieldset name={name} label={label} help={help}>
            <Controller name={name} control={control} render={render} />
        </Fieldset>
    );
};

export default Field;
