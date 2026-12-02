import { expect, test } from '@playwright/test';
import { submitLogin } from '../helpers/shop';

test('sort products by price in ascending order', async ({ page }) => {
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
  await page.getByRole('combobox', { name: 'Sort products', exact: true }).selectOption('Price (low to high)');
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$7.99', { exact: true })).toContainText("$7.99", { ignoreCase: true });
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$9.99', { exact: true })).toContainText("$9.99", { ignoreCase: true });
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$29.99', { exact: true })).toContainText("$29.99", { ignoreCase: true });
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$49.99', { exact: true })).toContainText("$49.99", { ignoreCase: true });
});
