import { expect, test } from '@playwright/test';
import { submitLogin } from '../helpers/shop';

test('product details match the listing', async ({ page }) => {
  await page.goto('/');
  // step: 0
  await submitLogin(page, 'standard_user', 'secret_sauce');
  // step: 1
  // step: 2
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByText('Products', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Products', { exact: true })).toContainText("Products", { ignoreCase: true });
  await page.locator('#item_4_title_link').click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\-item\.html(?:[/?#]|$)/);
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toContainText("Sauce Labs Backpack", { ignoreCase: true });
  await page.getByRole('button', { name: 'Back to products', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByText('Products', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Products', { exact: true })).toContainText("Products", { ignoreCase: true });
});