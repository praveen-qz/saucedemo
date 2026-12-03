import { expect, test } from '@playwright/test';

test('cart shows added products', async ({ page }) => {
  await page.goto('/');
  // step: 0

  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('standard_user');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('standard_user');
  // step: 1

  await page.getByRole('button', { name: 'Cart, 2 items', exact: true }).fill('secret_sauce');
  await expect(page.getByRole('button', { name: 'Cart, 2 items', exact: true })).toHaveValue('secret_sauce');
  // step: 2

  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await page.waitForURL('**/inventory.html');
  // step: 3

  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  // step: 4

  await page.locator('#add-to-cart-sauce-labs-bike-light').click();
  // step: 5

  await page.getByRole('button', { name: 'Cart, 2 items', exact: true }).click();
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/cart\.html(?:[/?#]|$)/);
  await expect(page.getByText('Your Cart', { exact: true })).toContainText("Your Cart", { ignoreCase: true });
});
