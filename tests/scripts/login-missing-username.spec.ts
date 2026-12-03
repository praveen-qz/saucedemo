import { expect, test } from '@playwright/test';

test('shows a username-required error when logging in without a username', async ({ page }) => {
  await page.goto('/');
  // step: 0
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('secret_sauce');
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue('secret_sauce');
  // step: 1
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.waitForURL('/');
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Epic sadface: Username is required', { exact: true })).toContainText("Epic sadface: Username is required", { ignoreCase: true });
});
