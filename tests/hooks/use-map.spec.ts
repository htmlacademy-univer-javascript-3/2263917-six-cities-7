import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');

  await page.route(
    'https://basemaps.cartocdn.com/**',
    (route) => route.abort()
  );
});

test('useMap should initialize Leaflet map with the correct city coordinates', async ({ page }) => {
  await page.evaluate(async () => {
    const [{ mountUseMapTestApp }, { CITIES }] = await Promise.all([
      import('/tests/fixtures/use-map-test-app.tsx'),
      import('/src/const/const.ts'),
    ]);

    const container = document.createElement('div');
    container.id = 'use-map-test-root';
    document.body.append(container);

    mountUseMapTestApp(container, CITIES[0]);
  });

  await expect(page.getByTestId('map-state'))
    .toHaveText('48.8566,2.3522,10');

  await expect(page.getByTestId('map-container'))
    .toHaveClass(/leaflet-container/);
});

test('useMap should not create another map when the city changes', async ({ page }) => {
  await page.evaluate(async () => {
    const [{ mountUseMapTestApp }, { CITIES }] = await Promise.all([
      import('/tests/fixtures/use-map-test-app.tsx'),
      import('/src/const/const.ts'),
    ]);

    const container = document.createElement('div');
    container.id = 'use-map-test-root';
    document.body.append(container);

    mountUseMapTestApp(container, CITIES[0]);
  });

  await expect(page.getByTestId('map-state'))
    .toHaveText('48.8566,2.3522,10');

  await page.evaluate(async () => {
    const [{ updateUseMapTestApp }, { CITIES }] = await Promise.all([
      import('/tests/fixtures/use-map-test-app.tsx'),
      import('/src/const/const.ts'),
    ]);

    updateUseMapTestApp(CITIES[3]);
  });

  await expect(page.getByTestId('map-state'))
    .toHaveText('48.8566,2.3522,10');

  await expect(page.getByTestId('map-container'))
    .toHaveClass(/leaflet-container/);
});
