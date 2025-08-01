import { Platform, Text, View } from 'react-native';
import Toast from 'react-native-root-toast';

let toastContainer = {
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 28,
    paddingHorizontal: 10,
    paddingVertical: 8,
    zIndex: 9999,
};

if (Platform.OS === 'android') {
    toastContainer = {
        ...toastContainer,
        elevation: 1,
        maxWidth: 288,
    };
}

const defaultOptions = {
    duration: Toast.durations.LONG,
    position: 110,
    animation: true,
    shadow: false,
    shadowColor: '#171717',
    textColor: '#f3f4f6',
    delay: 0,
    hideOnPress: true,
    opacity: 1,
    backgroundColor: 'transparent',
    onShow: () => {
        // Appear animation start callback
    },
    onShown: () => {
        // Appear animation end callback
    },
    onHide: () => {
        // Hide animation start callback
    },
    onHidden: () => {
        // Hide animation end callback
    },
};

const error = (message) => {
    Toast.show(
        <View style={{ ...toastContainer }}>
            <Text style={{ color: defaultOptions.textColor }}>{message}</Text>
        </View>,
        defaultOptions,
    );
};

const info = (message) => {
    Toast.show(
        <View style={{ ...toastContainer }}>
            <Text style={{ color: defaultOptions.textColor }}>{message}</Text>
        </View>,
        defaultOptions,
    );
};

const success = (message) => {
    Toast.show(
        <View style={{ ...toastContainer }}>
            <Text style={{ color: defaultOptions.textColor }}>{message}</Text>
        </View>,
        defaultOptions,
    );
};

const Toaster = {
    error,
    info,
    success,
};

export default Toaster;
