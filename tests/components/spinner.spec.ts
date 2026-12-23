import { test, expect } from '@playwright/test';

test('Spinner should render while offers are loading', async ({ page }) => {
  await page.route('**/login', async (route) => {
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    });
  });

  await page.route('**/offers', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.goto('/');

  const spinner = page.locator('.spinner');

  await expect(spinner).toBeVisible();
  await expect(spinner.locator('.spinner__circle')).toBeVisible();
});
