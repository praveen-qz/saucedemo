// Covers tests/cases/renew/renew-inventory-add-button-toggle-label.md
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers/shop';

test('The Add to cart button toggles to Remove and back', async ({ page }) => {
  await signIn(page);

  await page.getByTestId('add-to-cart-sauce-labs-fleece-jacket').click();
  await expect(page.getByTestId('remove-sauce-labs-fleece-jacket')).toHaveText('Remove');
  await expect(page.getByTestId('add-to-cart-sauce-labs-fleece-jacket')).toHaveCount(0);

  await page.getByTestId('remove-sauce-labs-fleece-jacket').click();
  await expect(page.getByTestId('add-to-cart-sauce-labs-fleece-jacket')).toHaveText('Add to cart');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
});
