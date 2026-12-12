import json from '@eslint/json'
import {defineConfig} from 'eslint/config'
import {configs as packageJsonConfigs} from 'eslint-plugin-package-json'

export default defineConfig(
    {
        name: 'emm-ess-config/json',
        files: ['**/*.json'],
        // package.json: eslint-plugin-package-json needs its own parser, json/json would silence all its rules
        ignores: ['**/package-lock.json', '**/package.json'],
        plugins: {json},
        language: 'json/json',
        extends: ['json/recommended'],
    },
    {
        name: 'emm-ess-config/jsonc',
        files: ['**/tsconfig*.json', '**/jsconfig*.json', '.vscode/*.json'],
        language: 'json/jsonc',
        languageOptions: {allowTrailingCommas: true},
    },
    packageJsonConfigs.recommended,
)
