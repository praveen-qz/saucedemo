import { expect, test } from '@playwright/test';
import { startCheckout, submitLogin } from '../helpers/shop';

test('checkout requires all information fields', async ({ page }) => {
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
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Cart, 1 items', exact: true })).toContainText("1", { ignoreCase: true });
  await page.getByRole('button', { name: 'Cart, 1 items', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/cart\.html(?:[/?#]|$)/);
  await expect(page.getByText('Your Cart', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Your Cart', { exact: true })).toContainText("Your Cart", { ignoreCase: true });
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack', exact: true })).toContainText("Sauce Labs Backpack", { ignoreCase: true });
  await startCheckout(page);
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/checkout\-step\-one\.html(?:[/?#]|$)/);
  await expect(page.getByText('Checkout: Your Information', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Checkout: Your Information', { exact: true })).toContainText("Checkout: Your Information", { ignoreCase: true });
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  // step: 7
  // expected: step 7 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Error: First Name is required', { exact: true })).toContainText("Error: First Name is required", { ignoreCase: true });
  await page.getByRole('textbox', { name: 'First Name', exact: true }).fill('Test');
  // step: 8
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  // step: 9
  // expected: step 9 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Error: Last Name is required', { exact: true })).toContainText("Error: Last Name is required", { ignoreCase: true });
  await page.getByRole('textbox', { name: 'Last Name', exact: true }).fill('User');
  // step: 10
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  // step: 11
  // expected: step 11 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Error: Postal Code is required', { exact: true })).toContainText("Error: Postal Code is required", { ignoreCase: true });
  // expected: step 11 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Checkout: Your Information', { exact: true })).toContainText("Checkout: Your Information", { ignoreCase: true });
});