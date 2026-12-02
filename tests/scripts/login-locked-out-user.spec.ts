import { expect, test } from '@playwright/test';

test('shows an error when a locked-out user tries to log in', async ({ page }) => {
  const password = process.env.LOCKED_OUT_USER_PASSWORD;
  if (!password) {
    throw new Error('LOCKED_OUT_USER_PASSWORD must be set');
  }

  await page.goto('/');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
  // step: 0

  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('locked_out_user');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('locked_out_user');
  // step: 1

  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(password);
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue(password);
  // step: 2

  await page.getByRole('button', { name: 'Login', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.', { exact: true })).toContainText("Epic sadface: Sorry, this user has been locked out.", { ignoreCase: true });
});
