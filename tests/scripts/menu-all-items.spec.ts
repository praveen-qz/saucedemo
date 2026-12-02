import { test, expect } from '@playwright/test';
import { expectPage, openCart, openMenu, signIn } from '../helpers/shop';

test('All Items in the side menu returns from the cart to the Products page', async ({ page }) => {
  await signIn(page);
  await openCart(page);

  await openMenu(page);
  await page.getByTestId('inventory-sidebar-link').click();

  await expectPage(page, 'Products', '/inventory.html');
  await expect(page.getByTestId('inventory-item')).toHaveCount(6);
});
