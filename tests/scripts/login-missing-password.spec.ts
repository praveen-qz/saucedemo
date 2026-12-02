import { expect, test } from '@playwright/test';

test('shows a required-password error when logging in without a password', async ({ page }) => {
  await page.goto('/');
  // step: 0
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('standard_user');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('standard_user');
  // step: 1
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Epic sadface: Password is required', { exact: true })).toContainText("Epic sadface: Password is required", { ignoreCase: true });
});