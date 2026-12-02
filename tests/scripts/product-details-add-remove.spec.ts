import { test, expect } from '@playwright/test';
import { signIn } from '../helpers/shop';

test('A product can be added to and removed from the cart on its details page', async ({ page }) => {
  await signIn(page);
  await page.getByText('Sauce Labs Fleece Jacket', { exact: true }).click();
  await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
  await expect(page.getByTestId('back-to-products')).toBeVisible();
  await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Fleece Jacket');

  await page.getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();
});
