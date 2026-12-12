import { test, expect } from '@playwright/test';

test('A product details URL cannot be opened without signing in', async ({ page }) => {
  await page.goto('/inventory-item.html?id=4');

  await expect(page.getByTestId('error')).toHaveText(
    "Epic sadface: You can only access '/inventory-item.html' when you are logged in.",
  );
  await expect(page.getByTestId('login-button')).toBeVisible();
});
