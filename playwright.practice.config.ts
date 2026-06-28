import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,

  use: {
    baseURL: 'https://your-app-url.com',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    headless: true
  }
});

/*How to run all tests with specific config 
npx playwright test --config=playwright.practice.config.ts 
To run specific test with specific config 
npx playwright test tests/ui/login.spec.ts --config=playwright.practice.config.ts*/
