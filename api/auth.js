import { Axios, Toaster, useAuthStore } from '@lib';
import { jwtDecode } from 'jwt-decode';

export const login = async (email, password) => {
    try {
        const data = await Axios.post('/login', {
            email,
            password,
        });

        const { token, user } = data;
        if (!jwtDecode(token)) {
            throw new Error('A intervenit o eroare. Te rugăm să încerci din nou.');
        }

        // Set authorization header
        Axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        // Update auth store
        useAuthStore.setState({
            token,
            user,
            isOnboarded: user?.hasOnboarded ?? false,
        });

        Toaster.success('Logare cu succes');
        return data;
    } catch (error) {
        console.error('Login error:', error);
        Toaster.error(error.message || error || 'Login failed');
        return null;
    }
};

export const logout = async () => {
    try {
        // Remove authorization header
        delete Axios.defaults.headers.common['Authorization'];

        // Clear auth store
        useAuthStore.setState({
            token: null,
            user: null,
            isOnboarded: false,
        });

        Toaster.success('Logout successful');
        return true;
    } catch (error) {
        console.error('Logout error:', error);
        Toaster.error('Logout failed');
        return false;
    }
};
