// Covers tests/cases/checkout-overview-three-items-totals.md
import { test, expect } from '@playwright/test';
import { addToCart, openCart, signIn, startCheckout, submitCheckoutInfo } from '../helpers/shop';

test('The checkout overview totals three products correctly', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await addToCart(page, 'sauce-labs-fleece-jacket');
  await addToCart(page, 'sauce-labs-onesie');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('3');
  await openCart(page);
  await startCheckout(page);
  await submitCheckoutInfo(page);

  await expect(page.getByTestId('inventory-item-name')).toHaveText([
    'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket', 'Sauce Labs Onesie',
  ]);
  await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $87.97');
  await expect(page.getByTestId('tax-label')).toHaveText('Tax: $7.04');
  await expect(page.getByTestId('total-label')).toHaveText('Total: $95.01');
});
