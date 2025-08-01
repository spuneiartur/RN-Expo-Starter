import { Axios, Toaster } from '@lib';
import { jwtDecode } from 'jwt-decode';

export const login = async (email, password) => {
    try {
        const data = await Axios.post('/login', {
            email,
            password,
        });

        const { token } = data;
        if (!jwtDecode(token)) {
            throw new Error('A intervenit o eroare. Te rugăm să încerci din nou.');
        }

        Toaster.success('Logare cu succes');
        return data;
    } catch (error) {
        console.error('Login error:', error);
        Toaster.error(error.message || error || 'Login failed');
        return null;
    }
};
