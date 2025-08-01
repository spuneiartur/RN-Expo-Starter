import axios from 'axios';
import { modelName } from 'expo-device';
import { Platform } from 'react-native';

// This is a placeholder for the auth store logout function
let logout = null;

// Function to set the actual logout implementation later
export const setLogoutFunction = (fn) => {
    logout = fn;
};

const Axios = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_BASE_URL,
    timeout: 6000,
    headers: {
        'Content-Type': 'application/json',
        'x-device-platform': Platform.OS,
        'x-device-info': modelName,
        'x-app-version': require('app.json').expo.version || 'unknown',
        'x-client-type': 'mobile',
    },
});

export const success = async (res) => {
    return res?.data;
};

export const error = async (err) => {
    if (err?.response?.status === 401) {
        logout?.();
    }

    // rethrow the error
    throw err?.response?.data || err?.message || err;
};

Axios.interceptors.response.use(success, error);

export default Axios;
