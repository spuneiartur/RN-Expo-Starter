import { useState } from 'react';
import { UnistylesRuntime } from 'react-native-unistyles';

const useTheme = () => {
    const [themeName, setTheme] = useState(UnistylesRuntime.themeName);
    const toggleTheme = () => {
        const nextThemeName = themeName === 'light' ? 'dark' : 'light';
        setTheme(nextThemeName);
        UnistylesRuntime.setTheme(nextThemeName);
    };

    return { toggleTheme, themeName };
};

export default useTheme;
