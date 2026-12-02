// Covers tests/cases/checkout-complete-order.md
import { test, expect } from '@playwright/test';
import { addToCart, expectPage, openCart, signIn, startCheckout, submitCheckoutInfo } from '../helpers/shop';

test('A user can complete an order from cart to confirmation', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  await openCart(page);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack']);
  await startCheckout(page);
  await submitCheckoutInfo(page);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack']);

  await page.getByTestId('finish').click();

  await expectPage(page, 'Checkout: Complete!', '/checkout-complete.html');
  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);

  await page.getByRole('button', { name: 'Back Home' }).click();
  await expectPage(page, 'Products', '/inventory.html');
});
