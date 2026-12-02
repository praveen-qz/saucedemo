import { test, expect } from '@playwright/test';
import { addToCart, openCart, openMenu, signIn } from '../helpers/shop';

test('Reset App State empties the cart', async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'sauce-labs-backpack');
  await addToCart(page, 'sauce-labs-bike-light');
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

  await openMenu(page);
  await page.getByTestId('reset-sidebar-link').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);

  await page.getByRole('button', { name: 'Close Menu' }).click();
  await expect(page.getByTestId('reset-sidebar-link')).toBeHidden();
  await openCart(page);
  await expect(page.getByTestId('inventory-item')).toHaveCount(0);
});
