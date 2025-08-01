module.exports = function (api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            [
                'react-native-unistyles/plugin',
                {
                    root: './constants/theme/unistyles.js',
                },
            ],
            [
                'module-resolver',
                {
                    root: ['./'],
                    alias: {
                        '@components': './components',
                        '@lib': './lib',
                        '@services': './services',
                        '@assets': './assets',
                        '@hooks': './hooks',
                        '@constants': './constants',
                    },
                    extensions: ['.js', '.jsx'],
                },
            ],
        ],
    };
};
