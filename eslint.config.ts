import docroco from './src'

export default docroco({
  markdown: true,
  jsonc: true,
  react: true,
  yaml: true,
  typescript: {
    overrides: {
      'ts/no-non-null-assertion': 'off',
      'ts/no-explicit-any': 'off',
    },
  },
  toml: true,
  test: true,
  formatter: true,
  type: 'app',
  ignores: ['**/*.d.ts', '**/fixtures'],
})
