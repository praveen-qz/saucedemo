import { test, expect } from '@playwright/test';

test('requires login to access inventory page', async ({ page }) => {
  await page.goto('/inventory.html');
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Epic sadface: You can only access \'/inventory.html\' when you are logged in.', { exact: true })).toContainText("Epic sadface: You can only access '/inventory.html' when you are logged in.", { ignoreCase: true });
});
