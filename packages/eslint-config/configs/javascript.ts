import js from '@eslint/js'
import {recommended as commentConfigRecommended} from '@eslint-community/eslint-plugin-eslint-comments/configs'
import {defineConfig} from 'eslint/config'

import {scriptFiles} from '../helper.js'

export default defineConfig(
    {
        name: 'emm-ess-config/linter-options',
        linterOptions: {
            reportUnusedDisableDirectives: 'error',
            reportUnusedInlineConfigs: 'error',
        },
    },
    {
        name: 'emm-ess-config/javascript',
        files: scriptFiles,
        extends: [
            js.configs.recommended,
            commentConfigRecommended,
        ],
        rules: {
            // @ts-expect-error it works, that's good enough for now
            'no-console': process.env.NODE_ENV === 'production'
                ? 'error'
                : 0,
            // @ts-expect-error it works, that's good enough for now
            'no-debugger': process.env.NODE_ENV === 'production'
                ? 'error'
                : 0,
        },
    },
)
