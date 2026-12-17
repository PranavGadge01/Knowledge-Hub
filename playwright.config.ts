import { defineConfig } from '@playwright/test'
import { realpathSync } from 'node:fs'

const baseURL = 'http://127.0.0.1:4174'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  outputDir: './tmp/playwright/results',
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL,
    colorScheme: 'light',
    viewport: { width: 1440, height: 960 },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --port 4174 --strictPort',
    cwd: realpathSync(process.cwd()),
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
