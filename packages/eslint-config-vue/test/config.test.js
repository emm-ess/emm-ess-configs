import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import path from 'node:path'
import {test} from 'node:test'

import {ESLint} from 'eslint'

import config from '../dist/index.js'

const fixtures = 'test/fixtures'

async function rulesFor(file) {
    const eslint = new ESLint({overrideConfigFile: true, overrideConfig: config})
    const {rules = {}} = await eslint.calculateConfigForFile(file)
    return Object.keys(rules)
}

for (const file of ['README.md', 'package.json', 'tsconfig.json', 'data.json']) {
    test(`no vue rules for ${file}`, async () => {
        const rules = await rulesFor(file)
        assert.deepEqual(rules.filter((rule) => rule.startsWith('vue/')), [])
    })
}

// every fixture gets linted (a file type the config doesn't cover is skipped silently),
// and none has a message without ruleId (parse error, "file ignored")
test('vue lints every file type', async () => {
    const eslint = new ESLint({overrideConfigFile: true, overrideConfig: config})
    const results = await eslint.lintFiles([fixtures])
    assert.deepEqual(new Set(results.map((result) => path.basename(result.filePath))), new Set(readdirSync(fixtures)))
    for (const result of results) {
        assert.deepEqual(result.messages.filter((message) => message.ruleId === null), [], result.filePath)
    }
})
