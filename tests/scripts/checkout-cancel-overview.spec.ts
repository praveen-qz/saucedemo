import { test, expect } from '@playwright/test';
import { addToCart, expectPage, openCart, signIn, startCheckout, submitCheckoutInfo } from '../helpers/shop';

test('Cancelling on the checkout overview returns to Products and keeps the cart', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await openCart(page);
  await startCheckout(page);
  await submitCheckoutInfo(page);

  await page.getByTestId('cancel').click();

  await expectPage(page, 'Products', '/inventory.html');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await openCart(page);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack']);
});
