const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.alias = {
    '@components': './components',
    '@lib': './lib',
    '@services': './services',
    '@assets': './assets',
    '@hooks': './hooks',
    '@constants': './constants',
};

// Ignore require cycle warnings
config.resolver.requireCycleIgnorePatterns = [/app\/.*/, /node_modules\/.*/, /components\/.*/, /hooks\/.*/, /lib\/.*/];

module.exports = config;
