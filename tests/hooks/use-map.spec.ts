import { test, expect, Page } from '@playwright/test';

const parisOffer = {
  id: 'offer-1',
  title: 'Test flat',
  type: 'apartment',
  price: 100,
  city: { name: 'Paris', location: { latitude: 48.8566, longitude: 2.3522, zoom: 10 } },
  location: { latitude: 48.8566, longitude: 2.3522, zoom: 16 },
  isFavorite: false,
  isPremium: false,
  rating: 4.5,
  previewImage: 'img/1.jpg',
};

const amsterdamOffer = {
  ...parisOffer,
  id: 'offer-2',
  title: 'Canal flat',
  city: { name: 'Amsterdam', location: { latitude: 52.3676, longitude: 4.9041, zoom: 10 } },
  location: { latitude: 52.3676, longitude: 4.9041, zoom: 16 },
};

const mockMainPage = async (page: Page) => {
  await page.route('https://basemaps.cartocdn.com/**', (route) => route.abort());
  await page.route('**/login', (route) => {
    if (route.request().resourceType() === 'document') {
      return route.continue();
    }
    return route.fulfill({ status: 401, contentType: 'application/json', body: '{}' });
  });
  await page.route('**/offers', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([parisOffer, amsterdamOffer]),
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
  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(1);

  await page.waitForFunction(() => {
    const container = document.querySelector('.cities__map') as
      | (HTMLElement & { _leaflet_id?: number })
      | null;
    return typeof container?._leaflet_id === 'number';
  });

  const initialId = await page.evaluate(() => {
    const container = document.querySelector('.cities__map') as
      | (HTMLElement & { _leaflet_id?: number })
      | null;
    return container?._leaflet_id;
  });

  const cityList = page.locator('.locations__list');
  await cityList.getByRole('button', { name: 'Amsterdam' }).click();

  await expect(cityList.locator('.tabs__item--active')).toContainText('Amsterdam');
  await expect(page.getByText('Canal flat')).toBeVisible();
  await expect(map).toHaveClass(/leaflet-container/);
  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(1);

  const leafletState = await page.evaluate(() => {
    const container = document.querySelector('.cities__map') as
      | (HTMLElement & { _leaflet_id?: number })
      | null;

    return {
      currentId: container?._leaflet_id,
      containersCount: document.querySelectorAll('.leaflet-container').length,
    };
  });

  expect(initialId).toBeDefined();
  expect(leafletState.currentId).toBe(initialId);
  expect(leafletState.containersCount).toBe(1);
});
