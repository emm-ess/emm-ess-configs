import {defineConfig} from 'eslint/config'
import {importX} from 'eslint-plugin-import-x'
import simpleImportSort from 'eslint-plugin-simple-import-sort'

import {scriptFiles} from '../helper.js'

export default defineConfig({
    name: 'emm-ess-config/imports',
    files: scriptFiles,
    plugins: {
        'simple-import-sort': simpleImportSort,
    },
    extends: [
        importX.flatConfigs.recommended,
        importX.flatConfigs.typescript,
    ],
    rules: {
        'import-x/no-extraneous-dependencies': ['error', {
            includeTypes: true,
        }],
        'import-x/no-cycle': 'error',
        'import-x/no-mutable-exports': 'error',
        'import-x/no-useless-path-segments': 'warn',
        'import-x/no-relative-packages': 'error',
        'import-x/newline-after-import': 'warn',
        'import-x/no-anonymous-default-export': 'warn',

        'simple-import-sort/imports': 'error',
        'simple-import-sort/exports': 'error',
    },
})
