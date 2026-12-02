// Covers tests/cases/sort-products-price-ascending.md
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers/shop';

test('Sorting by Price (low to high) orders products from cheapest', async ({ page }) => {
  await signIn(page);

  await page.getByTestId('product-sort-container').selectOption({ label: 'Price (low to high)' });

  await expect(page.getByTestId('active-option')).toHaveText('Price (low to high)');
  await expect(page.getByTestId('inventory-item-price')).toHaveText([
    '$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99',
  ]);
});
