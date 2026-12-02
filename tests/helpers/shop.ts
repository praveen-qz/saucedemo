import { expect, type Page } from '@playwright/test';

export const PASSWORD = 'secret_sauce';

export async function submitLogin(page: Page, username: string, password: string) {
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

export async function signIn(page: Page) {
  await page.goto('/');
  await submitLogin(page, 'standard_user', PASSWORD);
  await expectPage(page, 'Products', '/inventory.html');
}

/** Checks the heading as well as the URL, because the URL changes before the page renders. */
export async function expectPage(page: Page, heading: string, path: string) {
  await expect(page).toHaveURL(path);
  await expect(page.getByTestId('title')).toHaveText(heading);
}

/** Adds a product from the Products page, e.g. addToCart(page, 'sauce-labs-backpack'). */
export async function addToCart(page: Page, slug: string) {
  await page.getByTestId(`add-to-cart-${slug}`).click();
  await expect(page.getByTestId(`remove-${slug}`)).toBeVisible();
}

export async function openCart(page: Page) {
  await page.getByTestId('shopping-cart-link').click();
  await expectPage(page, 'Your Cart', '/cart.html');
}

export async function startCheckout(page: Page) {
  await page.getByTestId('checkout').click();
  await expectPage(page, 'Checkout: Your Information', '/checkout-step-one.html');
}

export async function submitCheckoutInfo(page: Page) {
  await page.getByTestId('firstName').fill('Test');
  await page.getByTestId('lastName').fill('User');
  await page.getByTestId('postalCode').fill('12345');
  await page.getByTestId('continue').click();
  await expectPage(page, 'Checkout: Overview', '/checkout-step-two.html');
}

export async function openMenu(page: Page) {
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await expect(page.getByTestId('logout-sidebar-link')).toBeVisible();
}
