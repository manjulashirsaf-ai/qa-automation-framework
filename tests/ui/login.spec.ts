import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('User login test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('admin', 'admin123');

  await expect(page).toHaveURL(/dashboard/);
});