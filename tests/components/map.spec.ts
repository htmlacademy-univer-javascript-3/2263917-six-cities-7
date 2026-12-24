import { test, expect } from '@playwright/test';

const city = {
  name: 'Paris',
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 13,
  },
};

const firstOffer = {
  id: 'offer-1',
  title: 'First apartment',
  type: 'apartment',
  price: 100,
  city,
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 16,
  },
  isFavorite: false,
  isPremium: false,
  rating: 4.5,
  previewImage: 'img/first.jpg',
};

const secondOffer = {
  id: 'offer-2',
  title: 'Second apartment',
  type: 'apartment',
  price: 150,
  city,
  location: {
    latitude: 48.8606,
    longitude: 2.3376,
    zoom: 16,
  },
  isFavorite: false,
  isPremium: false,
  rating: 4,
  previewImage: 'img/second.jpg',
};

const activeOffer = {
  ...firstOffer,
  description: 'Beautiful apartment',
  bedrooms: 2,
  goods: ['Wi-Fi'],
  host: {
    name: 'John',
    avatarUrl: 'img/avatar.jpg',
    isPro: true,
  },
  images: ['img/first.jpg'],
  maxAdults: 2,
};

test.beforeEach(async ({ page }) => {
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

  await page.route('https://basemaps.cartocdn.com/**', (route) =>
    route.abort()
  );
});

const mountMap = async (
  page: import('@playwright/test').Page,
  props: {
    city: typeof city;
    offers: typeof firstOffer[];
    activeOfferId?: string | null;
    activeOffer?: typeof activeOffer;
  }
) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle');

  await page.evaluate(async (mapProps) => {
    const { mountMapTestApp } = await import(
      '/tests/fixtures/map-test-app.tsx'
    );

    const container = document.createElement('div');
    container.id = 'map-test-root';
    document.body.append(container);

    mountMapTestApp(container, mapProps);
  }, props);

  await page.locator('#map-test-root .test-map').waitFor({ state: 'attached' });
};

test('Map should render a Leaflet map with markers for all offers', async ({ page }) => {
  await mountMap(page, {
    city,
    offers: [firstOffer, secondOffer],
  });

  const map = page.locator('#map-test-root .test-map');

  await expect(map).toHaveClass(/leaflet-container/);
  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(2);
});

test('Map should highlight the active offer marker', async ({ page }) => {
  await mountMap(page, {
    city,
    offers: [firstOffer, secondOffer],
    activeOfferId: 'offer-2',
  });

  const map = page.locator('#map-test-root .test-map');

  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(2);

  await expect(
    map.locator('.leaflet-marker-icon[src*="pin-active.svg"]')
  ).toHaveCount(1);

  await expect(
    map.locator('.leaflet-marker-icon[src*="pin.svg"]:not([src*="pin-active.svg"])')
  ).toHaveCount(1);
});

test('Map should render an additional marker for activeOffer', async ({ page }) => {
  await mountMap(page, {
    city,
    offers: [firstOffer, secondOffer],
    activeOffer,
  });

  const map = page.locator('#map-test-root .test-map');

  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(3);

  await expect(
    map.locator('.leaflet-marker-icon[src*="pin-active.svg"]')
  ).toHaveCount(1);
});

test('Map should remove old markers when offers change', async ({ page }) => {
  await mountMap(page, {
    city,
    offers: [firstOffer, secondOffer],
  });

  const map = page.locator('#map-test-root .test-map');

  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(2);

  await page.evaluate(async (mapProps) => {
    const { updateMapTestApp } = await import(
      '/tests/fixtures/map-test-app.tsx'
    );

    updateMapTestApp(mapProps);
  }, {
    city,
    offers: [firstOffer],
  });

  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(1);
});
