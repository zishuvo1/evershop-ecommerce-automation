import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  use: {
    baseURL: 'https://demo.evershop.io',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
