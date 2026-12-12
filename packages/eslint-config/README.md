# Shared Eslint Config

## Presets

| import                                         | what                                    |
|------------------------------------------------|-----------------------------------------|
| `@emm-ess-configs/eslint-config`               | everything below except the add-ons     |
| `@emm-ess-configs/eslint-config/type-checked`  | the default plus `typeCheckedOnly`      |
| `@emm-ess-configs/eslint-config/node`          | add-on: node API checks against engines |
| `@emm-ess-configs/eslint-config/browser`       | add-on: web API checks (browserslist)   |

```js
import {defineConfig} from 'eslint/config'
import baseConfig from '@emm-ess-configs/eslint-config/type-checked'
import nodeConfig from '@emm-ess-configs/eslint-config/node'

export default defineConfig(baseConfig, nodeConfig)
```

## Parts

The default export is built from named parts, each of which works on its own.
Pick them if you don't want everything:

```js
import {defineConfig} from 'eslint/config'
import {javascript, json, stylistic, typescript} from '@emm-ess-configs/eslint-config'

export default defineConfig(json, stylistic, javascript, typescript)
```

`markdown`, `json`, `stylistic` (neostandard + formatting), `javascript`, `imports`, `quality` (sonarjs, unicorn, regexp),
`typescript`, plus the add-ons `typeCheckedOnly`, `node` and `browser`.
Keep the order of the default (as listed): later parts override some rules of earlier ones.

## Type-checked linting

`type-checked` turns on `projectService` and looks for `tsconfig.json` files from the working directory.
In a monorepo that lints from elsewhere, set `languageOptions.parserOptions.tsconfigRootDir` yourself.

## Overriding rules

The JS/TS plugins (unicorn, sonarjs, import-x, …) are only registered for script files, because they can't handle JSON or Markdown.
A block that sets one of their rules needs `files`, otherwise ESLint stops with
`A configuration object specifies rule "unicorn/…", but could not find plugin "unicorn"`:

```js
import {scriptFiles} from '@emm-ess-configs/eslint-config/helper'

export default [
    ...baseConfig,
    {
        files: scriptFiles,
        rules: {'unicorn/no-null': 'error'},
    },
]
```
