import { test, expect } from '@playwright/test';

test('EmptyMain should render the empty state message', async ({ page }) => {
  await page.route('**/login', async (route) => {
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    });
  });

  await page.route('**/offers', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.goto('/');

  const emptyState = page.locator('.cities__no-places');

  await expect(emptyState).toBeVisible();
  await expect(emptyState.locator('.cities__status')).toHaveText(
    'No places to stay available'
  );
  await expect(emptyState.locator('.cities__status-description')).toHaveText(
    'We could not find any property available at the moment in this city'
  );
});
