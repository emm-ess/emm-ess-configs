# Shared Eslint Config for Vue

Builds on `@emm-ess-configs/eslint-config` (type-checked and browser presets) and adds the Vue rules.

The Vue rules alone are the named export `vue`. They set unicorn and import-x rules too, so put them after a base config:

```js
import {defineConfig} from 'eslint/config'
import {vue} from '@emm-ess-configs/eslint-config-vue'
import baseConfig from '@emm-ess-configs/eslint-config'

export default defineConfig(baseConfig, vue)
```

## Overriding rules

The JS/TS and Vue plugins (vue, unicorn, sonarjs, import-x, …) are only registered for script and `.vue` files, because they can't handle JSON or Markdown.
A block that sets one of their rules needs `files`, otherwise ESLint stops with
`A configuration object specifies rule "vue/…", but could not find plugin "vue"`:

```js
import vueConfig from '@emm-ess-configs/eslint-config-vue'
import {scriptFiles} from '@emm-ess-configs/eslint-config-vue/helper'

export default [
    ...vueConfig,
    {
        files: scriptFiles,
        rules: {'vue/no-undef-components': 'error'},
    },
]
```

Turning a rule off (`0` / `'off'`) works without `files`.

## Type-checked linting

Linting is type-checked with `projectService`, for `.vue` files too.
So the `tsconfig.json` that covers your components must include them, e.g. `"include": ["src/**/*.ts", "src/**/*.vue"]` (create-vue does this already).
