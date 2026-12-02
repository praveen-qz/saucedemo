import { expect, test } from '@playwright/test';

test('shows an error when logging in with an invalid password', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
  // step: 0
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('standard_user');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('standard_user');
  // step: 1
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('wrong_password');
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue('wrong_password');
  // step: 2
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Epic sadface: Username and password do not match any user in this service', { exact: true })).toContainText("Epic sadface: Username and password do not match any user in this service", { ignoreCase: true });
});
