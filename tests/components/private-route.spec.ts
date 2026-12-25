import { test, expect } from '@playwright/test';

test('PrivateRoute shows spinner while auth check is pending on favorites', async ({
  page,
}) => {
  let releaseAuthRequest: (() => void) | undefined;
  const authGate = new Promise<void>((resolve) => {
    releaseAuthRequest = resolve;
  });

  await page.route('**/login', async (route) => {
    await authGate;
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    });
  });

  await page.route('**/offers', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    })
  );

  await page.goto('/favorites');

  await expect(page.locator('.spinner')).toBeVisible();
  await expect(page.locator('.favorites')).toHaveCount(0);

  releaseAuthRequest?.();

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.locator('.spinner')).toHaveCount(0);
});

test('PrivateRoute renders favorites for authorized user', async ({ page }) => {
  await page.route('**/login', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        email: 'test@example.com',
        token: 'test-token',
      }),
    })
  );

  await page.route('**/offers', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    })
  );

  await page.route('**/favorite', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    })
  );

  await page.goto('/favorites');

  await expect(page).toHaveURL(/\/favorites$/);
  await expect(page.locator('.favorites')).toBeVisible();
});
