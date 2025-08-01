// Color Palette - Clean & Modern
const primary = '#5061FF'; // Vibrant indigo - main brand color
const secondary = '#38C1AD'; // Teal/turquoise - secondary actions
const accent = '#FF6B6B'; // Coral - accent/highlights
const success = '#22C55E'; // Green - success states
const warning = '#F59E0B'; // Amber - warnings/alerts
const error = '#EF4444'; // Red - error states
const info = '#3B82F6'; // Blue - information

// Neutrals
const dark = '#0F172A'; // Very dark blue-gray
const lightText = '#1E293B'; // Dark blue-gray for text on light bg
const darkText = '#F8FAFC'; // Off-white for text on dark bg
const white = '#FFFFFF'; // Pure white
const lightBg = '#F8FAFC'; // Off-white background
const neutralLight = '#E2E8F0'; // Light gray for borders, dividers
const neutralMid = '#94A3B8'; // Medium gray for secondary text, icons
const neutralDark = '#475569'; // Dark gray for text, borders on dark theme

const colors = {
    light: {
        // Base UI
        text: lightText,
        textSecondary: neutralDark,
        background: lightBg,
        surface: white,

        // Brand colors
        primary: primary,
        secondary: secondary,
        accent: accent,

        // Interactive elements
        btnPrimary: primary,
        btnPrimaryText: white,
        btnSecondary: secondary,
        btnSecondaryText: white,
        btnOutline: 'transparent',
        btnOutlineText: primary,
        btnOutlineBorder: primary,

        // Components
        card: white,
        cardBorder: neutralLight,
        input: white,
        inputBorder: neutralLight,
        inputText: lightText,
        placeholder: neutralMid,
        icon: neutralDark,
        divider: neutralLight,

        // Status colors
        success: success,
        warning: warning,
        error: error,
        info: info,

        // Tab navigation
        tabBar: white,
        tabBarBorder: neutralLight,
        tabIconDefault: neutralMid,
        tabIconSelected: primary,

        // Legacy (for backward compatibility)
        tint: primary,
        neutral: neutralLight,
    },
    dark: {
        // Base UI
        text: darkText,
        textSecondary: neutralLight,
        background: dark,
        surface: '#1E293B',

        // Brand colors
        primary: '#6373FF', // Lighter primary for dark mode
        secondary: '#3DD5C1', // Brighter secondary for dark mode
        accent: '#FF7676', // Brighter accent for dark mode

        // Interactive elements
        btnPrimary: '#FBBF24',
        btnPrimaryText: white,
        btnSecondary: '#3DD5C1',
        btnSecondaryText: white,
        btnOutline: 'transparent',
        btnOutlineText: '#6373FF',
        btnOutlineBorder: '#6373FF',

        // Components
        card: '#1E293B',
        cardBorder: '#334155',
        input: '#1E293B',
        inputBorder: '#334155',
        inputText: darkText,
        placeholder: '#94A3B8',
        icon: neutralLight,
        divider: '#334155',

        // Status colors
        success: '#34D399', // Brighter success for dark mode
        warning: '#FBBF24', // Brighter warning for dark mode
        error: '#F87171', // Brighter error for dark mode
        info: '#60A5FA', // Brighter info for dark mode

        // Tab navigation
        tabBar: '#1E293B',
        tabBarBorder: '#334155',
        tabIconDefault: '#64748B',
        tabIconSelected: '#6373FF',

        // Legacy (for backward compatibility)
        tint: '#6373FF',
        neutral: '#334155',
    },
};

export default colors;
