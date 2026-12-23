import { test, expect } from '@playwright/test';

const mountPrivateRoute = async (
  page: import('@playwright/test').Page,
  status: 'AUTH' | 'NO_AUTH' | 'UNKNOWN'
) => {
  await page.goto('/');

  await page.evaluate(async (authorizationStatus) => {
    const { mountPrivateRouteTestApp } = await import(
      '/tests/fixtures/private-route-test-app.tsx'
    );

    const container = document.createElement('div');
    container.id = 'private-route-test-root';
    document.body.append(container);

    mountPrivateRouteTestApp(container, authorizationStatus);
  }, status);
};

test('PrivateRoute should render children for authorized user', async ({ page }) => {
  await mountPrivateRoute(page, 'AUTH');

  await expect(page.getByTestId('protected-content')).toBeVisible();
  await expect(page.getByTestId('login-page')).toHaveCount(0);
});

test('PrivateRoute should redirect unauthorized user to login', async ({ page }) => {
  await mountPrivateRoute(page, 'NO_AUTH');

  await expect(page.getByTestId('login-page')).toBeVisible();
  await expect(page.getByTestId('protected-content')).toHaveCount(0);
});

test('PrivateRoute should render spinner when authorization status is unknown', async ({ page }) => {
  await mountPrivateRoute(page, 'UNKNOWN');

  await expect(
    page.locator('#private-route-test-root .spinner')
  ).toBeVisible();

  await expect(page.getByTestId('protected-content')).toHaveCount(0);
});
