import { test, expect } from '@playwright/test';
import { openMenu, signIn } from '../helpers/shop';

test('About in the side menu links to the Sauce Labs website', async ({ page }) => {
  await signIn(page);
  await openMenu(page);

  // Checks the target only, so the test does not depend on an external site being up.
  await expect(page.getByTestId('about-sidebar-link')).toHaveAttribute('href', /^https:\/\/(www\.)?saucelabs\.com\/?$/);
});
