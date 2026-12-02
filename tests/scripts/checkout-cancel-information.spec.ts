import { test, expect } from '@playwright/test';
import { addToCart, expectPage, openCart, signIn, startCheckout } from '../helpers/shop';

test('Cancelling on the checkout information page returns to the cart', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await openCart(page);
  await startCheckout(page);

  await page.getByTestId('cancel').click();

  await expectPage(page, 'Your Cart', '/cart.html');
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack']);
});
