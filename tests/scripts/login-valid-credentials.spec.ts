// Covers tests/cases/login-valid-credentials.md
import { test, expect } from '@playwright/test';
import { PASSWORD, expectPage, submitLogin } from '../helpers/shop';

test('Signing in with valid credentials opens the Products page', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('username')).toBeVisible();
  await expect(page.getByTestId('password')).toBeVisible();
  await expect(page.getByTestId('login-button')).toBeVisible();

  await submitLogin(page, 'standard_user', PASSWORD);

  await expectPage(page, 'Products', '/inventory.html');
  await expect(page.getByTestId('inventory-list')).toBeVisible();
});
