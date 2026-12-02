import { test, expect } from '@playwright/test';
import { signIn, submitLogin, openMenu } from '../helpers/shop';

test('logout returns to the login page', async ({ page }) => {
  await signIn(page);
  // step: 0
  await submitLogin(page, 'standard_user', 'secret_sauce');
  // step: 1
  // step: 2
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/inventory\.html(?:[/?#]|$)/);
  await expect(page.getByText('Products', { exact: true })).toHaveCount(1);
  await expect(page.getByText('Products', { exact: true })).toContainText("Products", { ignoreCase: true });
  await openMenu(page);
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Logout', exact: true })).toContainText("Logout", { ignoreCase: true });
  await page.getByRole('button', { name: 'Logout', exact: true }).click();
  await page.waitForURL('/');
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/(?:[/?#]|$)/);
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Login', exact: true })).toBeVisible();
});
