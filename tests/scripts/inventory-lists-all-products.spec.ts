import { expect, test } from '@playwright/test';

test('lists all products with their prices', async ({ page }) => {
  await page.goto('/');
  // step: 0
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('standard_user');
  await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toHaveValue('standard_user');
  // step: 1
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('secret_sauce');
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue('secret_sauce');
  // step: 2
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByText('Products', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Products', { exact: true })).toContainText("Products", { ignoreCase: true });
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.locator('#item_4_title_link')).toContainText("Sauce Labs Backpack", { ignoreCase: true });
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.locator('#item_0_title_link')).toContainText("Sauce Labs Bike Light", { ignoreCase: true });
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.locator('#item_1_title_link')).toContainText("Sauce Labs Bolt T-Shirt", { ignoreCase: true });
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.locator('#item_5_title_link')).toContainText("Sauce Labs Fleece Jacket", { ignoreCase: true });
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.locator('#item_2_title_link')).toContainText("Sauce Labs Onesie", { ignoreCase: true });
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.locator('#item_3_title_link')).toContainText("Test.allTheThings() T-Shirt (Red)", { ignoreCase: true });
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$29.99', { exact: true })).toContainText("$29.99", { ignoreCase: true });
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$9.99', { exact: true })).toContainText("$9.99", { ignoreCase: true });
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$49.99', { exact: true })).toContainText("$49.99", { ignoreCase: true });
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByText('$7.99', { exact: true })).toContainText("$7.99", { ignoreCase: true });
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.locator('#add-to-cart-sauce-labs-backpack')).toContainText("Add to cart", { ignoreCase: true });
});
