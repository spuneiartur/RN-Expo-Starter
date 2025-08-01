import { StyleSheet } from 'react-native-unistyles';
import { breakpoints } from './breakpoints';
import { theme } from './theme';

// Define the light and dark themes with all our enhanced theme components
export const themes = {
    light: {
        ...theme,
        colors: theme.colors.light,
    },
    dark: {
        ...theme,
        colors: theme.colors.dark,
    },
};

export const lightTheme = themes.light;
export const darkTheme = themes.dark;

// Configure the StyleSheet with our themes
StyleSheet.configure({
    settings: {
        adaptiveThemes: false,
        initialTheme: 'light',
    },
    breakpoints,
    themes: {
        light: themes.light,
        dark: themes.dark,
    },
});
