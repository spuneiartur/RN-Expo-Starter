import * as SecureStorageExpo from 'expo-secure-store';

const SecureStorage = {
    getStorageString: async (key) => {
        try {
            const value = await SecureStorageExpo.getItemAsync(key);
            if (value !== undefined && value !== null) {
                return value;
            }
        } catch (error) {
            console.log('[SECURED-STORAGE]', 'Error: ', error);
        }
        return null;
    },

    setStorageString: async (key, value) => {
        try {
            if (value === undefined || value === null) {
                await SecureStorageExpo.deleteItemAsync(key);
                return true;
            }
            await SecureStorageExpo.setItemAsync(key, value);
            return true;
        } catch (error) {
            console.log('[SECURED-STORAGE]', 'Error: ', error);
        }
        return false;
    },

    getStorageData: async (key) => {
        try {
            const value = await SecureStorageExpo.getItemAsync(key);
            if (value !== undefined && value !== null) {
                return JSON.parse(value);
            }
        } catch (error) {
            console.log('[SECURED-STORAGE]', 'Error: ', error);
        }
        return null;
    },

    setStorageData: async (key, value) => {
        try {
            if (value === undefined || value === null) {
                await SecureStorageExpo.deleteItemAsync(key);
                return true;
            }
            const jsonValue = JSON.stringify(value);
            await SecureStorageExpo.setItemAsync(key, jsonValue);
            return true;
        } catch (error) {
            console.log('[SECURED-STORAGE]', 'Error: ', error);
        }
        return false;
    },

    removeStorageItem: async (key) => {
        try {
            await SecureStorageExpo.deleteItemAsync(key);
            return true;
        } catch (error) {
            console.log('[SECURED-STORAGE]', 'Error removing item: ', error);
            return false;
        }
    },
};

export default SecureStorage;
