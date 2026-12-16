import { defineConfig, devices } from '@playwright/test';

// Runs against the production build (`astro preview`), under the same base path
// GitHub Pages uses, so broken links and asset paths fail here first.
const BASE = '/callmyagent-website/';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:4321${BASE}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'pnpm preview --port 4321',
    url: `http://localhost:4321${BASE}`,
    reuseExistingServer: !process.env.CI,
  },
});
