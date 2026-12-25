import { test, expect } from '@playwright/test';

test('PublicRoute shows spinner while auth check is pending and renders login on 401', async ({ page }) => {
  let releaseAuthRequest: (() => void) | undefined;
  const authGate = new Promise<void>((resolve) => {
    releaseAuthRequest = resolve;
  });

  await page.route('**/login', async (route) => {
    if (route.request().resourceType() === 'document') {
      await route.continue();
      return;
    }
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

  await page.goto('/login', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('.spinner')).toBeVisible();
  await expect(page.locator('.login__form')).toHaveCount(0);

  releaseAuthRequest?.();

  await expect(page.locator('.login__form')).toBeVisible();
  await expect(page.locator('.spinner')).toHaveCount(0);
});

test('PublicRoute redirects authorized user from login to main page', async ({ page }) => {
  await page.route('**/login', (route) => {
    if (route.request().resourceType() === 'document') {
      return route.continue();
    }
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ email: 'test@example.com', token: 'test-token' }),
    });
  });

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

  await page.goto('/login');

  await expect(page).toHaveURL('/');
  await expect(page.locator('.locations__list')).toBeVisible();
});
