import { expect, test } from '@playwright/test';

test('remove a product from inventory', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
  // step: 0

  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('standard_user');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('standard_user');
  // step: 1

  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('secret_sauce');
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue('secret_sauce');
  // step: 2

  await page.getByRole('button', { name: 'Login', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByRole('combobox', { name: 'Sort products', exact: true })).toContainText("Products", { ignoreCase: true });

  await page.getByRole('button', { name: 'Remove', exact: true }).click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Cart, 1 items', exact: true })).toContainText("1", { ignoreCase: true });

  await page.getByRole('button', { name: 'Remove', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.locator('#add-to-cart-sauce-labs-backpack')).toContainText("Add to cart", { ignoreCase: true });
});
