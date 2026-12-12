import markdown from '@eslint/markdown'
import {defineConfig} from 'eslint/config'

export default defineConfig({
    name: 'emm-ess-config/markdown',
    files: ['**/*.md'],
    plugins: {markdown},
    extends: ['markdown/recommended'],
})
