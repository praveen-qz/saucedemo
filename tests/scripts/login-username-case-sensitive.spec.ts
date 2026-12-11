// Covers tests/cases/login-username-case-sensitive.md
import { test, expect } from '@playwright/test';
import { PASSWORD, submitLogin } from '../helpers/shop';

test('The username is case-sensitive', async ({ page }) => {
  await page.goto('/');

  await submitLogin(page, 'Standard_User', PASSWORD);

  await expect(page.getByTestId('error')).toHaveText(
    'Epic sadface: Username and password do not match any user in this service',
  );
  await expect(page).toHaveURL('/');
});
