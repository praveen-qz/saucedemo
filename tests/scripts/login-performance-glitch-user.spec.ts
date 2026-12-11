// Covers tests/cases/login-performance-glitch-user.md
import { test, expect } from '@playwright/test';
import { PASSWORD, expectPage, submitLogin } from '../helpers/shop';

test('The performance_glitch_user can sign in and reach the Products page', async ({ page }) => {
  test.slow();
  await page.goto('/');
  await expect(page.getByTestId('login-button')).toBeVisible();

  await submitLogin(page, 'performance_glitch_user', PASSWORD);

  await expectPage(page, 'Products', '/inventory.html');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});
