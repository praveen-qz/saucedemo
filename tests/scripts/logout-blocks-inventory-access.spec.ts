// Covers tests/cases/logout-blocks-inventory-access.md
import { test, expect } from '@playwright/test';
import { openMenu, signIn } from '../helpers/shop';

test('After logging out, the Products page cannot be opened directly', async ({ page }) => {
  await signIn(page);
  await openMenu(page);
  await page.getByTestId('logout-sidebar-link').click();
  await expect(page.getByTestId('login-button')).toBeVisible();

  await page.goto('/inventory.html');

  await expect(page.getByTestId('error')).toHaveText(
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  );
  await expect(page.getByTestId('login-button')).toBeVisible();
});
