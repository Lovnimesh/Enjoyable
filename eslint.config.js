import js from '@eslint/js';
import globals from 'globals';
import prettier from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
    globalIgnores(['**/node_modules/**', '**/dist/**', '**/coverage/**']),

    {
        files: ['services/**/*.{js,mjs}'],

        extends: [js.configs.recommended],

        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.node,
                ...globals.es2021,
            },
        },

        plugins: {
            prettier: prettierPlugin,
        },

        rules: {
            'prettier/prettier': [
                'error',
                {
                    singleQuote: true,
                    parser: 'flow',
                },
            ],
            'no-console': 'warn',

            'prefer-destructuring': [
                'error',
                {
                    object: true,
                    array: false,
                },
            ],

            'no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '^(req|res|next|val)$',
                },
            ],
        },
    },

    prettier,
]);
