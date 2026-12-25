import { test, expect } from '@playwright/test';

test('should display server error and return to the current route after retry', async ({ page }) => {
  let offersRequests = 0;

  await page.route('**/offers', async (route) => {
    offersRequests += 1;

    if (offersRequests === 1) {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Server error' }),
      });
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.route('**/login', async (route) => {
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    });
  });

  await page.goto('/unknown-route');

  await expect(
    page.getByRole('heading', {
      name: 'Server is temporarily unavailable',
    })
  ).toBeVisible();

  await expect(
    page.getByText('Something went wrong. Please try again later.')
  ).toBeVisible();

  const retryButton = page.getByRole('button', {
    name: 'Попробовать снова',
  });

  await expect(retryButton).toBeVisible();
  await retryButton.click();

  await expect(
    page.getByRole('heading', { name: '404 Not Found' })
  ).toBeVisible();

  await expect(page).toHaveURL('/unknown-route');
  expect(offersRequests).toBeGreaterThanOrEqual(2);
});
