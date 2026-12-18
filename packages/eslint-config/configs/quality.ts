import e18e from '@e18e/eslint-plugin'
import {defineConfig} from 'eslint/config'
import {configs as regexConfigs} from 'eslint-plugin-regexp'
import {configs as sonarjsConfigs} from 'eslint-plugin-sonarjs'
import unicorn from 'eslint-plugin-unicorn'

import {scriptFiles} from '../helper.js'

export default defineConfig(
    {
        name: 'emm-ess-config/quality',
        files: scriptFiles,
        extends: [
            // only ban-dependencies: the other e18e rules repeat or contradict unicorn
            e18e.configs.moduleReplacements,
            sonarjsConfigs.recommended,
            unicorn.configs.recommended,
            regexConfigs.recommended,
        ],
        rules: {
            'unicorn/name-replacements': ['error', {
                replacements: {
                    env: false,
                },
            }],

            'sonarjs/todo-tag': 0,
            'sonarjs/fixme-tag': 0,
            'unicorn/prevent-abbreviations': 0,
        },
    },
    {
        // seems like unicorn has a bug in this rule
        name: 'emm-ess-config/bug-fix',
        files: ['**/eslint.config.*'],
        rules: {'unicorn/no-top-level-side-effects': 0},
    },
)
