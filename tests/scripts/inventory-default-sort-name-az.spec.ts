// Covers tests/cases/inventory-default-sort-name-az.md
import { test, expect } from '@playwright/test';
import { signIn } from '../helpers/shop';

test('Products are sorted by Name (A to Z) by default', async ({ page }) => {
  await signIn(page);

  await expect(page.getByTestId('active-option')).toHaveText('Name (A to Z)');
  await expect(page.getByTestId('inventory-item-name')).toHaveText([
    'Sauce Labs Backpack',
    'Sauce Labs Bike Light',
    'Sauce Labs Bolt T-Shirt',
    'Sauce Labs Fleece Jacket',
    'Sauce Labs Onesie',
    'Test.allTheThings() T-Shirt (Red)',
  ]);
});
