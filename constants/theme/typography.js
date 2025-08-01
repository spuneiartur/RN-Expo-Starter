/**
 * Typography System
 * A comprehensive typography system based on modern design principles
 */

// You may want to replace 'System' with specific fonts for your app
// such as 'Inter' or 'SF Pro Text' if you've imported them
const fontFamily = {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
    mono: 'SpaceMono',
};

// Modern type scale with better visual hierarchy
const fontSize = {
    xs: 12, // Captions, labels
    sm: 14, // Secondary text
    md: 16, // Body text
    lg: 18, // Subtitles
    xl: 20, // Section titles
    xl2: 24, // Card headings
    xl3: 32, // Page titles
    xl4: 40, // Hero text
    xl5: 48, // Display text
};

// Font weights using standard naming
const fontWeight = {
    light: '300',
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
    black: '900',
};

// Appropriate line heights for readability
const lineHeight = {
    xs: 16, // For xs text
    sm: 20, // For sm text
    md: 24, // For md text
    lg: 28, // For lg text
    xl: 28, // For xl text
    xl2: 32, // For xl2 text
    xl3: 40, // For xl3 text
    xl4: 48, // For xl4 text
    xl5: 56, // For xl5 text
};

// Letter spacing for fine-tuning readability
const letterSpacing = {
    tighter: -0.8,
    tight: -0.4,
    normal: 0,
    wide: 0.4,
    wider: 0.8,
    widest: 1.6,
};

// Text styles for common use cases
const textStyles = {
    display: {
        fontSize: fontSize.xl5,
        lineHeight: lineHeight.xl5,
        fontWeight: fontWeight.bold,
        letterSpacing: letterSpacing.tight,
    },
    h1: {
        fontSize: fontSize.xl4,
        lineHeight: lineHeight.xl4,
        fontWeight: fontWeight.bold,
        letterSpacing: letterSpacing.tight,
    },
    h2: {
        fontSize: fontSize.xl3,
        lineHeight: lineHeight.xl3,
        fontWeight: fontWeight.bold,
        letterSpacing: letterSpacing.tight,
    },
    h3: {
        fontSize: fontSize.xl2,
        lineHeight: lineHeight.xl2,
        fontWeight: fontWeight.bold,
    },
    h4: {
        fontSize: fontSize.xl,
        lineHeight: lineHeight.xl,
        fontWeight: fontWeight.semiBold,
    },
    subtitle1: {
        fontSize: fontSize.lg,
        lineHeight: lineHeight.lg,
        fontWeight: fontWeight.semiBold,
    },
    subtitle2: {
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontWeight: fontWeight.semiBold,
    },
    body1: {
        fontSize: fontSize.md,
        lineHeight: lineHeight.md,
        fontWeight: fontWeight.regular,
    },
    body2: {
        fontSize: fontSize.sm,
        lineHeight: lineHeight.sm,
        fontWeight: fontWeight.regular,
    },
    button: {
        fontSize: fontSize.md,
        fontWeight: fontWeight.medium,
        letterSpacing: letterSpacing.wide,
    },
    caption: {
        fontSize: fontSize.xs,
        lineHeight: lineHeight.xs,
        fontWeight: fontWeight.regular,
    },
    overline: {
        fontSize: fontSize.xs,
        lineHeight: lineHeight.xs,
        fontWeight: fontWeight.medium,
        letterSpacing: letterSpacing.wider,
        textTransform: 'uppercase',
    },
};

const typography = {
    fontFamily,
    fontSize,
    fontWeight,
    lineHeight,
    letterSpacing,
    textStyles,
};

export default typography;
