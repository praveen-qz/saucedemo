import { test, expect } from '@playwright/test';
import { openMenu, signIn } from '../helpers/shop';

test('The side menu shows its five links and can be closed', async ({ page }) => {
  await signIn(page);

  await openMenu(page);
  // Matched by test id because only "About" has an href, so the others have no link role.
  await expect(page.getByTestId(/-sidebar-link$/)).toHaveText([
    'All Items', 'Dynamic Catalog', 'About', 'Logout', 'Reset App State',
  ]);

  for (const link of await page.getByTestId(/-sidebar-link$/).all()) {
    await expect(link).toBeVisible();
  }

  await page.getByRole('button', { name: 'Close Menu' }).click();
  await expect(page.getByTestId('logout-sidebar-link')).toBeHidden();
});
