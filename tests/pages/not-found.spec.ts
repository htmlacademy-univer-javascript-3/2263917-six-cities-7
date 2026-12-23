import { test, expect } from '@playwright/test';

test('NotFoundPage should display 404 message and return to the main page', async ({ page }) => {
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

  await page.goto('/unknown-route');

  await expect(
    page.getByRole('heading', { name: '404 Not Found' })
  ).toBeVisible();

  const homeLink = page.locator('.page a');

  await expect(homeLink).toHaveAttribute('href', '/');

  await homeLink.click();

  await expect(page).toHaveURL('/');
  await expect(page.locator('.locations__list')).toBeVisible();
});
