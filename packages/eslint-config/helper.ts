import path from 'node:path'

import {includeIgnoreFile} from 'eslint/config'

export {default as globals} from 'globals'

// files the TypeScript rules get applied to (`.vue` too: its `<script>` is TS)
export const tsFiles = [
    '**/*.?(c|m)ts?(x)',
    '**/*.vue',
]

/**
files the JS/TS-only plugins (unicorn, sonarjs, import-x, …) get applied to;
use it for your own rule overrides
*/
export const scriptFiles = [
    ...tsFiles,
    '**/*.?(c|m)js?(x)',
]

export function addGitIgnore(gitIgnoreDirectory: string) {
    const gitignorePath = path.resolve(gitIgnoreDirectory, '.gitignore')
    return includeIgnoreFile(gitignorePath, {
        name: 'Imported .gitignore patterns',
        gitignoreResolution: true,
    })
}
