import { test, expect } from '@playwright/test';

test('PublicRoute should render spinner when authorization status is unknown', async ({ page }) => {
  await page.route('**/login', async (route) => {
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    });
  });

  const authResponse = page.waitForResponse(
    (response) => response.url().endsWith('/login')
  );

  await page.goto('/');
  await authResponse;

  // Даём checkAuthAction завершить обработку ответа.
  await page.waitForFunction(async () => {
    const { store } = await import('/src/store/index.ts');
    return store.getState().user.authorizationStatus === 'NO_AUTH';
  });

  await page.evaluate(async () => {
    const { mountPublicRouteTestApp } = await import(
      '/tests/fixtures/public-route-test-app.tsx'
    );

    const container = document.createElement('div');
    container.id = 'public-route-test-root';
    document.body.append(container);

    mountPublicRouteTestApp(container, 'UNKNOWN');
  });

  await expect(
    page.locator('#public-route-test-root .spinner')
  ).toBeVisible();

  await expect(page.getByTestId('public-content')).toHaveCount(0);
  await expect(page.getByTestId('main-page')).toHaveCount(0);
});
