import { expect, test } from '@playwright/test';

test('cart shows added products', async ({ page }) => {
  await page.goto('/');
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
  await expect(page.getByText('Products', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Products', { exact: true })).toContainText("Products", { ignoreCase: true });
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Cart, 1 items', exact: true })).toContainText("1", { ignoreCase: true });
  await page.locator('#add-to-cart-sauce-labs-bike-light').click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Cart, 2 items', exact: true })).toContainText("2", { ignoreCase: true });
  await page.getByRole('button', { name: 'Cart, 2 items', exact: true }).click();
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/cart\.html(?:[/?#]|$)/);
  await expect(page.getByText('Your Cart', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Your Cart', { exact: true })).toContainText("Your Cart", { ignoreCase: true });
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack', exact: true })).toContainText("Sauce Labs Backpack", { ignoreCase: true });
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$29.99', { exact: true })).toContainText("$29.99", { ignoreCase: true });
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'View details for Sauce Labs Bike Light', exact: true })).toContainText("Sauce Labs Bike Light", { ignoreCase: true });
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$9.99', { exact: true })).toContainText("$9.99", { ignoreCase: true });
});