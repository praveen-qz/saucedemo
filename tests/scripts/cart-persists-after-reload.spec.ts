import { test, expect } from '@playwright/test';
import { addToCart, openCart, signIn } from '../helpers/shop';

test('The cart keeps its products after a page reload', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-onesie');
  await openCart(page);

  await page.reload();

  await expect(page.getByTestId('title')).toHaveText('Your Cart');
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Onesie']);
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});
