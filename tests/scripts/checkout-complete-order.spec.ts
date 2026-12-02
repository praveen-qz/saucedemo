import { expect, test } from '@playwright/test';
import { openCart, startCheckout, submitLogin } from '../helpers/shop';

test('completes an order and returns to Products', async ({ page }) => {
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
  await openCart(page);
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/cart\.html(?:[/?#]|$)/);
  await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack', exact: true })).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack', exact: true })).toContainText("Sauce Labs Backpack", { ignoreCase: true });
  await startCheckout(page);
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/checkout\-step\-one\.html(?:[/?#]|$)/);
  await expect(page.getByText('Checkout: Your Information', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Checkout: Your Information', { exact: true })).toContainText("Checkout: Your Information", { ignoreCase: true });
  await page.getByRole('textbox', { name: 'First Name', exact: true }).fill('Test');
  // step: 7
  await page.getByRole('textbox', { name: 'Last Name', exact: true }).fill('User');
  await expect(page.getByRole('textbox', { name: 'Last Name', exact: true })).toHaveValue('User');
  // step: 8
  await page.getByRole('textbox', { name: 'Zip/Postal Code', exact: true }).fill('12345');
  await expect(page.getByRole('textbox', { name: 'Zip/Postal Code', exact: true })).toHaveValue('12345');
  // step: 9
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  // step: 10
  // expected: step 10 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/checkout\-step\-two\.html(?:[/?#]|$)/);
  await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack', exact: true })).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'View details for Sauce Labs Backpack', exact: true })).toContainText("Sauce Labs Backpack", { ignoreCase: true });
  await page.getByRole('button', { name: 'Finish', exact: true }).click();
  // step: 11
  // expected: step 11 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/checkout\-complete\.html(?:[/?#]|$)/);
  await expect(page.getByRole('heading', { name: 'Thank you for your order!', exact: true })).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Thank you for your order!', exact: true })).toContainText("Thank you for your order!", { ignoreCase: true });
  await page.getByRole('button', { name: 'Back Home', exact: true }).click();
  // step: 12
  // expected: step 12 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByText('Products', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Products', { exact: true })).toContainText("Products", { ignoreCase: true });
});