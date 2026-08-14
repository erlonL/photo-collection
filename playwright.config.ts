import { defineConfig, devices } from '@playwright/test'

const chromePath = process.env.CHROME_PATH || '/usr/bin/google-chrome'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  timeout: 30_000,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4173/photo-collection/',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: {
      executablePath: chromePath,
      args: ['--no-sandbox', '--enable-webgl', '--use-gl=swiftshader']
    }
  },
  webServer: {
    command: 'GITHUB_ACTIONS=true pnpm build && GITHUB_ACTIONS=true pnpm preview --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173/photo-collection/',
    reuseExistingServer: true,
    timeout: 120_000
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } }
  ]
})
