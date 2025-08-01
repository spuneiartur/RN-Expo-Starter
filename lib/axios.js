import axios from 'axios';
import { modelName } from 'expo-device';
import { Platform } from 'react-native';

export const axiosBaseHeaders = {
    'Content-Type': 'application/json',
    'x-device-platform': Platform.OS,
    'x-device-info': modelName,
    'x-app-version': require('app.json').expo.version || 'unknown',
    'x-client-type': 'mobile',
};

const Axios = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_BASE_URL,
    timeout: 6000,
    headers: axiosBaseHeaders,
});

export const success = async (res) => {
    return res?.data;
};

export const error = async (err) => {
    throw err?.response?.data || err?.message || err;
};

Axios.interceptors.response.use(success, error);

export default Axios;
