import { test, expect } from '@playwright/test';

test('Adding products updates the cart badge', async ({ page }) => {
  const password = process.env.SAUCE_DEMO_PASSWORD;
  if (!password) {
    throw new Error('SAUCE_DEMO_PASSWORD must be set');
  }

  await page.goto('/');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
  // step: 0
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('standard_user');
  // expected: step 0 The username field contains the entered username.
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('standard_user');
  // step: 1
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(password);
  // expected: step 1 The password field contains the entered password.
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue(password);
  // step: 2
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.waitForURL('**/inventory.html');
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByRole('combobox', { name: 'Sort products', exact: true })).toContainText("Products", { ignoreCase: true });
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Cart, 1 items', exact: true })).toContainText("1", { ignoreCase: true });
  await page.locator('#add-to-cart-sauce-labs-bike-light').click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Cart, 2 items', exact: true })).toContainText("2", { ignoreCase: true });
});
