// Covers tests/cases/renew/renew-sort-name-za-first-item.md
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers/shop';

test('Sorting by Name (Z to A) puts the red T-shirt first', async ({ page }) => {
  await signIn(page);

  await page.getByTestId('product-sort-container').selectOption({ label: 'Name (Z to A)' });

  await expect(page.getByTestId('active-option')).toHaveText('Name (Z to A)');
  const names = page.getByTestId('inventory-item-name');
  await expect(names.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
  await expect(names.last()).toHaveText('Sauce Labs Backpack');
});
