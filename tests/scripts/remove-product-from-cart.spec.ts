// Covers tests/cases/remove-product-from-cart.md
import { test, expect } from '@playwright/test';
import { addToCart, openCart, signIn } from '../helpers/shop';

test('Removing a product in the cart leaves the other product', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await addToCart(page, 'sauce-labs-bike-light');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  await openCart(page);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);

  await page.getByTestId('remove-sauce-labs-backpack').click();

  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Bike Light']);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});
