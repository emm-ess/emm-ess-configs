import {defineConfig} from 'eslint/config'

import typeCheckedOnly from './configs/type-checked-only.js'
import baseConfig from './index.js'

export default defineConfig(baseConfig, typeCheckedOnly)
