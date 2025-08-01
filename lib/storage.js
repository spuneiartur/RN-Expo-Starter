import AsyncStorage from '@react-native-async-storage/async-storage';

const Storage = {
    getStorageString: async (key) => {
        try {
            const value = await AsyncStorage.getItem(key);
            if (value !== undefined && value !== null) {
                return value;
            }
        } catch (error) {
            console.log('[ASYNC-STORAGE]', 'Error: ', error);
        }
        return null;
    },

    setStorageString: async (key, value) => {
        try {
            if (value === undefined || value === null) {
                await AsyncStorage.removeItem(key);
                return true;
            }
            await AsyncStorage.setItem(key, value);
            return true;
        } catch (error) {
            console.log('[ASYNC-STORAGE]', 'Error: ', error);
        }
        return false;
    },

    getStorageData: async (key) => {
        try {
            const value = await AsyncStorage.getItem(key);
            if (value !== undefined && value !== null) {
                return JSON.parse(value);
            }
        } catch (error) {
            console.log('[ASYNC-STORAGE]', 'Error: ', error);
        }
        return null;
    },

    setStorageData: async (key, value) => {
        try {
            if (value === undefined || value === null) {
                await AsyncStorage.removeItem(key);
                return true;
            }
            const jsonValue = JSON.stringify(value);
            await AsyncStorage.setItem(key, jsonValue);
            return true;
        } catch (error) {
            console.log('[ASYNC-STORAGE]', 'Error: ', error);
        }
        return false;
    },
};

export default Storage;
