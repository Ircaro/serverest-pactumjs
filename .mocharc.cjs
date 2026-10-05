const isCI = process.env.CI === 'true'

module.exports = {
  'node-option': ['import=tsx'],
  require: ['src/config/hooks.ts'],
  extension: ['ts'],
  parallel: true,
  jobs: isCI ? 2 : 4,
  timeout: 30000,
  slow: 1000,
  forbidOnly: isCI,
  grep: process.env.GREP,
  reporter: 'mocha-multi-reporters',
  'reporter-option': ['configFile=reporters.json'],
}
