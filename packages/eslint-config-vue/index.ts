import {defineConfig} from 'eslint/config'

import browserConfig from '@emm-ess-configs/eslint-config/browser'
import typeChecked from '@emm-ess-configs/eslint-config/type-checked'

import vue from './vue.js'

export {default as vue} from './vue.js'

export default defineConfig(typeChecked, browserConfig, vue)
