import { login as loginApi } from 'api/auth';
import { isJWTValid } from 'functions';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import Axios, { setLogoutFunction } from './axios';
import SecureStorage from './secure-storage';

// Adapter for SecureStore
const secureStorage = {
    getItem: async (name) => {
        console.log('[AUTH-STORE] Getting item:', name);
        const result = await SecureStorage.getStorageData(name);
        console.log('[AUTH-STORE] Get result:', result ? 'Data exists' : 'No data');
        return result;
    },
    setItem: async (name, value) => {
        console.log('[AUTH-STORE] Setting item:', name);
        return await SecureStorage.setStorageData(name, value);
    },
    removeItem: async (name) => {
        console.log('[AUTH-STORE] Removing item:', name);
        return await SecureStorage.removeStorageItem(name);
    },
};

const createAuthStore = (set, _get) => {
    const logout = async () => {
        delete Axios.defaults.headers.common['Authorization'];
        set({ token: null, user: null, isOnboarded: false });
    };

    const login = async (email, password) => {
        const data = await loginApi(email, password);

        if (!data) return false;
        console.log('received data', data);
        const { token, user } = data;
        Axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        set({
            token,
            user,
            isOnboarded: user?.hasOnboarded || false,
        });
        return true;
    };

    setLogoutFunction(logout);

    return {
        token: null,
        user: null,
        isOnboarded: false,

        logout,
        login,
    };
};

// Create the store with persist middleware
const useAuthStore = create(
    persist(createAuthStore, {
        name: process.env.EXPO_PUBLIC_AUTH_SECURE_STORAGE_KEY,
        storage: createJSONStorage(() => secureStorage),
        partialize: (state) => ({
            token: state.token,
            user: state.user,
            isOnboarded: state.isOnboarded,
        }),
        onRehydrateStorage: () => (state) => {
            console.log('[AUTH-STORE] Rehydrated state:', state ? 'State exists' : 'No state');

            if (isJWTValid(state?.token)) {
                Axios.defaults.headers.common['Authorization'] = `Bearer ${state.token}`;
            } else {
                console.log('[AUTH-STORE] Token is invalid, logging out');
                state.logout();
            }
        },
    }),
);

export default useAuthStore;
