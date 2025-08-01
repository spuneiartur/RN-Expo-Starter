const babelParser = require('@babel/eslint-parser');
const js = require('@eslint/js');
const prettier = require('eslint-config-prettier');
const prettierPlugin = require('eslint-plugin-prettier');
const react = require('eslint-plugin-react');
const reactNative = require('eslint-plugin-react-native');
const globals = require('globals');

module.exports = [
    js.configs.recommended,
    {
        files: ['**/*.js', '**/*.jsx'],
        languageOptions: {
            ecmaVersion: 2021,
            sourceType: 'module',
            parser: babelParser,
            parserOptions: {
                requireConfigFile: false,
                babelOptions: {
                    presets: ['module:metro-react-native-babel-preset'],
                },
            },
            globals: {
                ...globals.browser,
                ...globals.jquery,
                ...globals.node,
            },
        },
        plugins: {
            react,
            'react-native': reactNative,
            'prettier': prettierPlugin,
        },
        rules: {
            ...react.configs.recommended.rules,
            ...reactNative.configs.all.rules,
            'prettier/prettier': 'error',
            'react/react-in-jsx-scope': 'off',
            'react-native/no-inline-styles': 'off',
            'react/prop-types': 'off',
            'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
            'react-native/no-raw-text': 'off',
            'react-native/no-color-literals': 'off',
        },
        settings: {
            react: {
                version: 'detect',
            },
        },
    },
    {
        rules: {
            ...prettier.rules,
        },
    },
];
