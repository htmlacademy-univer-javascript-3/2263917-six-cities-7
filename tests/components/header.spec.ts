import { test, expect } from '@playwright/test';

test('Header should render logo and sign-in link for unauthorized user', async ({ page }) => {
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

  const header = page.locator('.header');

  await expect(header).toBeVisible();
  await expect(header.getByRole('img', { name: '6 cities logo' })).toBeVisible();
  await expect(header.locator('.header__login')).toHaveText('Sign in');
  await expect(header.locator('.header__signout')).toHaveCount(0);
});

test('Header should render user information for authorized user', async ({ page }) => {
  await page.route('**/login', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        email: 'test@example.com',
        token: 'test-token',
      }),
    });
  });

  await page.route('**/favorite', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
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

  const header = page.locator('.header');

  await expect(header.locator('.header__user-name')).toContainText('test@example.com');
  await expect(header.locator('.header__favorite-count')).toHaveText('0');
  await expect(header.locator('.header__signout')).toHaveText('Sign out');
  await expect(header.locator('.header__login')).toHaveCount(0);
});

test('Header should log out user when Sign out is clicked', async ({ page }) => {
  await page.route('**/login', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        email: 'test@example.com',
        token: 'test-token',
      }),
    });
  });

  await page.route('**/favorite', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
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

  const header = page.locator('.header');

  await expect(header.locator('.header__signout')).toBeVisible();

  await header.getByRole('button', { name: 'Sign out' }).click();

  await expect(header.locator('.header__login')).toHaveText('Sign in');
  await expect(header.locator('.header__signout')).toHaveCount(0);
  await expect(header.locator('.header__user-name')).toHaveCount(0);
});
