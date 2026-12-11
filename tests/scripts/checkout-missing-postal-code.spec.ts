// Covers tests/cases/checkout-missing-postal-code.md
import { test, expect } from '@playwright/test';
import { addToCart, expectPage, openCart, signIn, startCheckout } from '../helpers/shop';

test('Checkout requires a Zip/Postal Code', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await openCart(page);
  await startCheckout(page);

  await page.getByTestId('firstName').fill('Test');
  await page.getByTestId('lastName').fill('User');
  await page.getByTestId('continue').click();

  await expect(page.getByTestId('error')).toHaveText('Error: Postal Code is required');
  await expectPage(page, 'Checkout: Your Information', '/checkout-step-one.html');
});
