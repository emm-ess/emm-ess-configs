import assert from 'node:assert/strict'
import {readdirSync} from 'node:fs'
import path from 'node:path'
import {test} from 'node:test'

import {ESLint} from 'eslint'

import * as parts from '@emm-ess-configs/eslint-config'
import browser from '@emm-ess-configs/eslint-config/browser'
import node from '@emm-ess-configs/eslint-config/node'
import typeChecked from '@emm-ess-configs/eslint-config/type-checked'

const fixtures = 'test/fixtures'
const base = parts.default

async function lint(config) {
    const eslint = new ESLint({overrideConfigFile: true, overrideConfig: config})
    return eslint.lintFiles([fixtures])
}

const presets = {
    base,
    typeChecked,
    node: [...base, ...node],
    browser: [...base, ...browser],
}

// every fixture gets linted (a file type the config doesn't cover is skipped silently),
// and none has a message without ruleId (parse error, "file ignored")
for (const [name, config] of Object.entries(presets)) {
    test(`${name} lints every file type`, async () => {
        const results = await lint(config)
        assert.deepEqual(new Set(results.map((result) => path.basename(result.filePath))), new Set(readdirSync(fixtures)))
        for (const result of results) {
            assert.deepEqual(result.messages.filter((message) => message.ruleId === null), [], result.filePath)
        }
    })
}

// a missing plugin or a rule that can't load throws
for (const [name, part] of Object.entries(parts)) {
    test(`part ${name} loads on its own`, async () => {
        const results = await lint(part)
        assert.ok(results.length > 0)
    })
}
