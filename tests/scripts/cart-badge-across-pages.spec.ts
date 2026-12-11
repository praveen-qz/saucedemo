// Covers tests/cases/renew/renew-cart-badge-across-pages.md
import { test, expect } from '@playwright/test';
import { addToCart, openCart, signIn } from '../helpers/shop';

test('The cart badge stays the same on the Products, details and cart pages', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await addToCart(page, 'sauce-labs-bike-light');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

  await page.getByText('Sauce Labs Fleece Jacket', { exact: true }).click();
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Fleece Jacket');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

  await openCart(page);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  await expect(page.getByTestId('inventory-item')).toHaveCount(2);
});
