import { TouchableOpacity } from 'react-native';

const _Button = ({ children, ...props }) => {
    return <TouchableOpacity {...props}>{children}</TouchableOpacity>;
};

export default _Button;
