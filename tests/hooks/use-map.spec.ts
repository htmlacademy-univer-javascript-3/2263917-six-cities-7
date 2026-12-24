import { test, expect, Page } from '@playwright/test';

const mockMainPage = async (page: Page) => {
  await page.route('https://basemaps.cartocdn.com/**', (route) => route.abort());

  await page.route('**/login', (route) =>
    route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    })
  );

  await page.route('**/offers', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    })
  );
};

test('useMap initializes Leaflet map container on MainPage', async ({ page }) => {
  await mockMainPage(page);
  await page.goto('/');

  const map = page.locator('.cities__map');
  await expect(map).toHaveClass(/leaflet-container/);
});

test('useMap reuses existing Leaflet map instance when city changes', async ({ page }) => {
  await mockMainPage(page);
  await page.goto('/');

  const map = page.locator('.cities__map');
  await expect(map).toHaveClass(/leaflet-container/);

  await page.evaluate(() => {
    const container = document.querySelector('.cities__map') as
      | (HTMLElement & { _leaflet_id?: number })
      | null;
    (window as unknown as { __initialLeafletId?: number }).__initialLeafletId =
      container?._leaflet_id;
  });

  await page.locator('.locations__list').getByRole('button', { name: 'Amsterdam' }).click();

  const leafletIds = await page.evaluate(() => {
    const container = document.querySelector('.cities__map') as
      | (HTMLElement & { _leaflet_id?: number })
      | null;
    const initialId = (window as unknown as { __initialLeafletId?: number })
      .__initialLeafletId;

    return {
      initialId,
      currentId: container?._leaflet_id,
      containersCount: document.querySelectorAll('.leaflet-container').length,
    };
  });

  expect(leafletIds.initialId).toBeDefined();
  expect(leafletIds.currentId).toBe(leafletIds.initialId);
  expect(leafletIds.containersCount).toBe(1);
});
