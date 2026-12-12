import {defineConfig} from 'eslint/config'
import {configs as tsEslintConfigs} from 'typescript-eslint'

import {tsFiles} from '../helper.js'

export default defineConfig({
    files: tsFiles,
    extends: [
        ...tsEslintConfigs.strict,
        ...tsEslintConfigs.stylistic,
        {
            name: 'emm-ess-config/typescript',
            rules: {
                '@typescript-eslint/consistent-type-imports': ['error', {
                    prefer: 'type-imports',
                }],
                '@typescript-eslint/consistent-type-definitions': ['warn', 'type'],

                // ToDo: check why turning off sonarjs-rules for ts is needed
                'sonarjs/prefer-enum-initializers': 0,
                'sonarjs/prefer-nullish-coalescing': 0,
                'sonarjs/different-types-comparison': 0,

                'import-x/no-unresolved': 0,
            },
        },
    ],
})
