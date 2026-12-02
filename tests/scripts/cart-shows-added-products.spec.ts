import { test, expect } from '@playwright/test';
import { submitLogin } from '../helpers/shop';

test('cart shows added products', async ({ page }) => {
  await page.goto('/');
  // step: 0
  await submitLogin(page, 'standard_user', 'secret_sauce');
  // step: 1
  // step: 2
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
});