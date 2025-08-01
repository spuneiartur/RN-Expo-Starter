import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { secureStorageAdapter } from './auth-store-adapter';

const createAuthStore = (_set, _get) => {
    return {
        token: null,
        user: null,
        isOnboarded: false,
    };
};

// Create the store with persist middleware
const useAuthStore = create(
    persist(createAuthStore, {
        name: process.env.EXPO_PUBLIC_AUTH_SECURE_STORAGE_KEY,
        storage: createJSONStorage(() => secureStorageAdapter),
        partialize: (state) => ({
            token: state.token,
            user: state.user,
            isOnboarded: state.isOnboarded,
        }),
        onRehydrateStorage: () => (state) => {
            console.log('[AUTH-STORE] Rehydrated state:', state ? 'State exists' : 'No state');
        },
    }),
);

export default useAuthStore;
