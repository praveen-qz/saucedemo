import { expect, test } from '@playwright/test';

test('locked-out user cannot log in', async ({ page }) => {
  await page.goto('/');
  // step: 0

  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('locked_out_user');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('locked_out_user');
  // step: 1

  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('secret_sauce');
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue('secret_sauce');
  // step: 2

  await page.getByRole('button', { name: 'Login', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.', { exact: true })).toContainText("Epic sadface: Sorry, this user has been locked out.", { ignoreCase: true });
});
