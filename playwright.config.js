// @ts-check
const { defineConfig, devices } = require('@playwright/test');

// Alamat situs bisa diganti lewat environment variable,
// misalnya untuk menjalankan The Internet secara lokal (http://localhost:5000).
const THE_INTERNET_URL = process.env.THE_INTERNET_URL || 'https://the-internet.herokuapp.com';
const DEMOQA_URL = process.env.DEMOQA_URL || 'https://demoqa.com';

// CHROME_PATH dipakai hanya kalau browser bawaan Playwright tidak bisa diunduh.
const launchOptions = process.env.CHROME_PATH
  ? { executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] }
  : {};

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    ...devices['Desktop Chrome'],
    launchOptions,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'the-internet',
      testDir: './tests/the-internet',
      use: { baseURL: THE_INTERNET_URL },
    },
    {
      name: 'demoqa',
      testDir: './tests/demoqa',
      use: { baseURL: DEMOQA_URL },
    },
  ],
});
