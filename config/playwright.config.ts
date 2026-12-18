import { defineConfig } from '@playwright/test'
import { resolve } from 'node:path'

const baseURL = 'http://127.0.0.1:3105'
export default defineConfig({
  testDir: '../src/backend/tests/e2e',
  use: { baseURL, channel: process.env.PW_CHANNEL || 'chrome', trace: 'retain-on-failure' },
  webServer: {
    cwd: resolve(import.meta.dirname, '..'),
    command: 'npm run start -- --port 3105',
    url: baseURL,
    env: { CELLGUARD_DB: ':memory:' },
  },
  workers: 1,
})
