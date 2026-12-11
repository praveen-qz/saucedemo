// Covers tests/cases/checkout-overview-payment-shipping-info.md
import { test, expect } from '@playwright/test';
import { addToCart, openCart, signIn, startCheckout, submitCheckoutInfo } from '../helpers/shop';

test('The checkout overview shows payment and shipping information', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-bike-light');
  await openCart(page);
  await startCheckout(page);
  await submitCheckoutInfo(page);
  await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Bike Light']);

  await expect(page.getByTestId('payment-info-value')).toHaveText('SauceCard #31337');
  await expect(page.getByTestId('shipping-info-value')).toHaveText('Free Pony Express Delivery!');
});
