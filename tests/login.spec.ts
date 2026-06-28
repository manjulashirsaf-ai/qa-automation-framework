import { test, expect } from '@playwright/test';

test('basic framework sanity test', async ({ page }) => {
  await page.goto('https://example.com');

  await expect(page).toHaveTitle(/Example/);
});

