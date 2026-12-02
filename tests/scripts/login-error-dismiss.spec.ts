import { test, expect } from '@playwright/test';

test('The login error can be dismissed with its close button', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('login-button').click();
  await expect(page.getByTestId('error')).toBeVisible();

  await page.getByTestId('error-button').click();

  await expect(page.getByTestId('error')).toHaveCount(0);
  await expect(page.getByTestId('login-button')).toBeVisible();
});
