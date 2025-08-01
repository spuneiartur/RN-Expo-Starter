/**
 * Spacing System
 * A comprehensive 8-point grid system for consistent spacing
 */

const baseUnit = 4;

const spacing = {
    // Base spacing units
    0: 0,
    1: baseUnit * 1, // 4px
    2: baseUnit * 2, // 8px
    3: baseUnit * 3, // 12px
    4: baseUnit * 4, // 16px
    5: baseUnit * 5, // 20px
    6: baseUnit * 6, // 24px
    8: baseUnit * 8, // 32px
    10: baseUnit * 10, // 40px
    12: baseUnit * 12, // 48px
    16: baseUnit * 16, // 64px
    20: baseUnit * 20, // 80px
    24: baseUnit * 24, // 96px
    32: baseUnit * 32, // 128px

    // Named aliases for common use
    xxs: baseUnit * 1, // 4px - tiny details
    xs: baseUnit * 2, // 8px - small spacing
    sm: baseUnit * 3, // 12px - default compact spacing
    md: baseUnit * 4, // 16px - standard spacing
    lg: baseUnit * 6, // 24px - section spacing
    xl: baseUnit * 8, // 32px - component spacing
    xl2: baseUnit * 12, // 48px - large separation
    xl3: baseUnit * 16, // 64px - section separation
    xl4: baseUnit * 24, // 96px - page separation
    xl5: baseUnit * 32, // 128px - large layout spacing

    // Screen edge safety margins
    screenEdge: baseUnit * 4,

    // Layout
    gutter: baseUnit * 4,
};

export default spacing;
