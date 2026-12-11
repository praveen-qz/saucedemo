// Covers tests/cases/product-details-open-via-image.md
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers/shop';

test('Clicking a product image opens its details page', async ({ page }) => {
  await signIn(page);

  await page.getByRole('img', { name: 'Sauce Labs Bolt T-Shirt' }).click();

  await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Bolt T-Shirt');
  await expect(page.getByTestId('inventory-item-price')).toHaveText('$15.99');
});
