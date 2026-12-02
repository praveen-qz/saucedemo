import { test, expect } from '@playwright/test';

test('shows a required-username error when username is missing', async ({ page }) => {
  await page.goto('/');
  // step: 0
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toBeVisible();
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('secret_sauce');
  // step: 2
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Epic sadface: Username is required', { exact: true })).toContainText("Epic sadface: Username is required", { ignoreCase: true });
});