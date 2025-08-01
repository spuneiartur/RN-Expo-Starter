import { logout } from 'api/auth';
import axios from 'axios';
import { router } from 'expo-router';
import useAuthStore from './auth-store';
import { axiosBaseHeaders } from './axios';

const Axios = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_BASE_URL,
    timeout: 6000,
    headers: axiosBaseHeaders,
});

const withBearer = (req) => {
    const token = useAuthStore.getState().token;
    if (token) {
        req.headers.authorization = `Bearer ${token}`;
    }
    return req;
};

export const success = async (res) => {
    return res?.data;
};

export const error = async (err) => {
    if (err?.response?.status !== 401) {
        throw err?.response?.data || err?.message || err;
    }

    try {
        await logout();
    } catch {
        router.push('/login');
    }

    // rethrow the error
    throw err?.response?.data || err?.message || err;
};

Axios.interceptors.request.use(withBearer);
Axios.interceptors.response.use(success, error);

export default Axios;
