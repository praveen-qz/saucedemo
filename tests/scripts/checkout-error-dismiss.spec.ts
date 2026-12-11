// Covers tests/cases/renew/renew-checkout-error-dismiss.md
import { test, expect } from '@playwright/test';
import { addToCart, expectPage, openCart, signIn, startCheckout } from '../helpers/shop';

test('The checkout information error can be dismissed', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-onesie');
  await openCart(page);
  await startCheckout(page);

  await page.getByTestId('continue').click();
  await expect(page.getByTestId('error')).toBeVisible();

  await page.getByTestId('error-button').click();

  await expect(page.getByTestId('error')).toHaveCount(0);
  await expectPage(page, 'Checkout: Your Information', '/checkout-step-one.html');
});
