import { test, expect } from '@playwright/test';
import { signIn } from '../helpers/shop';

test('The footer links to the Sauce Labs social pages in a new tab', async ({ page }) => {
  await signIn(page);

  const links = {
    X: 'https://x.com/saucelabs',
    Facebook: 'https://www.facebook.com/saucelabs',
    LinkedIn: 'https://www.linkedin.com/company/sauce-labs/',
  };
  for (const [name, href] of Object.entries(links)) {
    const link = page.getByRole('contentinfo').getByRole('link', { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toHaveAttribute('target', '_blank');
  }
});
