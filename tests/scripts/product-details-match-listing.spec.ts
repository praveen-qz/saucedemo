import { expect, test } from '@playwright/test';

test('product details match the listing', async ({ page }) => {
  await page.goto('/');
  // step: 0
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('standard_user');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('standard_user');
  // step: 1
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('secret_sauce');
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue('secret_sauce');
  // step: 2
  await page.getByRole('button', { name: 'Back to products', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByRole('combobox', { name: 'Sort products', exact: true })).toContainText("Products", { ignoreCase: true });
  await page.locator('#item_4_img_link').click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\-item\.html(?:[/?#]|$)/);
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toContainText("Sauce Labs Backpack", { ignoreCase: true });
  await page.getByRole('button', { name: 'Back to products', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByRole('combobox', { name: 'Sort products', exact: true })).toContainText("Products", { ignoreCase: true });
});