// Covers tests/cases/login-both-fields-empty.md
import { test, expect } from '@playwright/test';

test('Submitting the login form with both fields empty asks for a username', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('username')).toHaveValue('');
  await expect(page.getByTestId('password')).toHaveValue('');

  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('error')).toHaveText('Epic sadface: Username is required');
});
