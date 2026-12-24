import { test, expect } from '@playwright/test';

const mockApi = async (page: import('@playwright/test').Page) => {
  await page.route('**/login', async (route) => {
    if (route.request().resourceType() === 'document') {
      await route.continue();
      return;
    }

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
};

test('Main route should render the main page', async ({ page }) => {
  await mockApi(page);

  await page.goto('/');

  await expect(page.locator('.locations__list')).toBeVisible();
  await expect(page.getByText('Paris', { exact: true })).toBeVisible();
});

test('Login route should render the login page for unauthorized user', async ({ page }) => {
  await mockApi(page);

  await page.goto('/login');

  await expect(page.locator('.login__title')).toHaveText('Sign in');
  await expect(page.locator('.login__form')).toBeVisible();
});

test('Favorites route should redirect unauthorized user to login', async ({ page }) => {
  await mockApi(page);

  await page.goto('/favorites');

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.locator('.login__title')).toHaveText('Sign in');
});

test('Unknown route should render the not found page', async ({ page }) => {
  await mockApi(page);

  await page.goto('/unknown-route');

  await expect(page.getByRole('heading', { name: '404 Not Found' })).toBeVisible();
});

const mockAuthorizedApi = async (page: import('@playwright/test').Page) => {
  await page.route('**/login', async (route) => {
    if (route.request().resourceType() === 'document') {
      await route.continue();
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        email: 'test@example.com',
        token: 'test-token',
      }),
    });
  });

  await page.route('**/offers', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.route('**/favorite', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });
};

test('Login route should redirect authorized user to main page', async ({ page }) => {
  await mockAuthorizedApi(page);

  await page.goto('/login');

  await expect(page).toHaveURL('/');
  await expect(page.locator('.locations__list')).toBeVisible();
});

test('Favorites route should render for authorized user', async ({ page }) => {
  await mockAuthorizedApi(page);

  await page.goto('/favorites');

  await expect(page).toHaveURL('/favorites');
  await expect(page.locator('.page__main--favorites')).toBeVisible();
  await expect(page.locator('.favorites__status')).toHaveText(
    'Nothing yet saved.'
  );
});
