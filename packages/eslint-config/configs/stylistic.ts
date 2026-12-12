import {defineConfig} from 'eslint/config'
import {neostandard} from 'neostandard'

import {scriptFiles, tsFiles} from '../helper.js'

export default defineConfig(
    ...neostandard({
        ts: true,
        files: scriptFiles,
        filesTs: tsFiles,
    }),
    {
        name: 'emm-ess-config/stylistic',
        files: scriptFiles,
        rules: {
            '@stylistic/indent': ['error', 4, {
                // 0 would be nicer but somehow eslint is not working with that
                SwitchCase: 1,
            }],
            '@stylistic/brace-style': ['error', 'stroustrup', {
                allowSingleLine: true,
            }],
            '@stylistic/block-spacing': ['error', 'never'],
            '@stylistic/space-before-function-paren': ['error', {
                anonymous: 'never',
                named: 'never',
                asyncArrow: 'always',
            }],
            '@stylistic/no-multi-spaces': ['error', {
                exceptions: {
                    VariableDeclarator: true,
                    ImportDeclaration: true,
                },
            }],
            '@stylistic/comma-dangle': ['error', 'always-multiline'],
            '@stylistic/key-spacing': ['error', {
                mode: 'minimum',
            }],
            '@stylistic/object-property-newline': ['error', {
                allowAllPropertiesOnSameLine: true,
            }],
            '@stylistic/semi': ['error', 'never', {
                beforeStatementContinuationChars: 'always',
            }],
            '@stylistic/multiline-ternary': ['warn', 'always'],
            '@stylistic/operator-linebreak': ['warn', 'before'],
            '@stylistic/quotes': ['error', 'single'],
            '@stylistic/quote-props': ['error', 'as-needed'],
            '@stylistic/object-curly-spacing': ['error', 'never'],
            '@stylistic/arrow-parens': ['error', 'always'],
        },
    },
)
