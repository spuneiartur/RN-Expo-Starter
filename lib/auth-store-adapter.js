import SecureStorage from './secure-storage';

// Adapter for SecureStore
export const secureStorageAdapter = {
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
