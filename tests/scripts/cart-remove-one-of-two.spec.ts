// Covers tests/cases/cart-remove-one-of-two.md
import { test, expect } from '@playwright/test';
import { addToCart, openCart, signIn } from '../helpers/shop';

test('Removing one of two products from the cart keeps the other', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await addToCart(page, 'sauce-labs-onesie');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  await openCart(page);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Onesie']);

  await page.getByTestId('remove-sauce-labs-backpack').click();

  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Onesie']);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});
