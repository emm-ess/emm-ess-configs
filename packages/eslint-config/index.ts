import {defineConfig} from 'eslint/config'

import imports from './configs/imports.js'
import javascript from './configs/javascript.js'
import json from './configs/json.js'
import markdown from './configs/markdown.js'
import quality from './configs/quality.js'
import stylistic from './configs/stylistic.js'
import typescript from './configs/typescript.js'

// the parts, each usable on its own; `node`, `browser` and `typeCheckedOnly` are add-ons not in the default
export {default as browser} from './configs/browser.js'
export {default as imports} from './configs/imports.js'
export {default as javascript} from './configs/javascript.js'
export {default as json} from './configs/json.js'
export {default as markdown} from './configs/markdown.js'
export {default as node} from './configs/node.js'
export {default as quality} from './configs/quality.js'
export {default as stylistic} from './configs/stylistic.js'
export {default as typeCheckedOnly} from './configs/type-checked-only.js'
export {default as typescript} from './configs/typescript.js'

// order matters: later parts override earlier ones (e.g. unicorn turns off some core rules)
export default defineConfig(
    markdown,
    json,
    stylistic,
    javascript,
    imports,
    quality,
    typescript,
)
