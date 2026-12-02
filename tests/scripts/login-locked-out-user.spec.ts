// Covers tests/cases/login-locked-out-user.md
import { test, expect } from '@playwright/test';
import { PASSWORD, submitLogin } from '../helpers/shop';

test('A locked out user cannot sign in', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('username')).toBeVisible();
  await expect(page.getByTestId('password')).toBeVisible();
  await expect(page.getByTestId('login-button')).toBeVisible();

  await submitLogin(page, 'locked_out_user', PASSWORD);

  await expect(page.getByTestId('error')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  await expect(page).toHaveURL('/');
  await expect(page.getByTestId('login-button')).toBeVisible();
});
