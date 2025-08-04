import fs from 'node:fs/promises'

import { flatConfigsToRulesDTS } from 'eslint-typegen/core'
import docroco from 'src'

const configs = await docroco({
  markdown: true,
  jsonc: true,
  react: true,
  yaml: true,
  typescript: true,
  toml: true,
  test: true,
})
const configNames = configs.map(({ name }) => name).filter(Boolean) as string[]

let dts = await flatConfigsToRulesDTS(configs, {
  includeAugmentation: false,
})

dts += `
// Names of all the configs
export type ConfigNames = ${configNames.map(name => `'${name}'`).join(' | ')}
`

await fs.writeFile('./src/typegen.d.ts', dts)
