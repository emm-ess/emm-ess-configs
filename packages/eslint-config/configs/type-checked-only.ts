import {defineConfig} from 'eslint/config'
import {configs as tsEslintConfigs} from 'typescript-eslint'

import {tsFiles} from '../helper.js'

// only the type-aware layer; `../type-checked.js` is the full preset
export default defineConfig({
    files: tsFiles,
    languageOptions: {
        // type-aware rules crash without it; tsconfigRootDir defaults to the cwd
        parserOptions: {projectService: true},
    },
    extends: [
        ...tsEslintConfigs.strictTypeCheckedOnly,
        ...tsEslintConfigs.stylisticTypeCheckedOnly,
        {
            name: 'emm-ess-config/type-check',
            rules: {
                '@typescript-eslint/switch-exhaustiveness-check': 'error',
            },
        },
    ],
})
