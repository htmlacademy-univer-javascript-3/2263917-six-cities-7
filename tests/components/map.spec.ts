import { test, expect, Page } from '@playwright/test';

const API_URL = 'https://14.design.htmlacademy.pro/six-cities';

const city = {
  name: 'Paris',
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 13,
  },
};

const offers = [
  {
    id: 'offer-1',
    title: 'First apartment',
    type: 'apartment',
    price: 100,
    city,
    location: { latitude: 48.8566, longitude: 2.3522, zoom: 16 },
    isFavorite: false,
    isPremium: false,
    rating: 4.5,
    previewImage: 'img/first.jpg',
  },
  {
    id: 'offer-2',
    title: 'Second apartment',
    type: 'apartment',
    price: 150,
    city,
    location: { latitude: 48.8606, longitude: 2.3376, zoom: 16 },
    isFavorite: false,
    isPremium: false,
    rating: 4,
    previewImage: 'img/second.jpg',
  },
];

const offerDetails = {
  ...offers[0],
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

const mockBaseApi = async (page: Page) => {
  await page.route('https://basemaps.cartocdn.com/**', (route) => route.abort());

  await page.route(`${API_URL}/login`, (route) =>
    route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    })
  );

  await page.route(`${API_URL}/offers`, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offers),
    })
  );
};

test('Map renders Leaflet container and markers for all offers on MainPage', async ({ page }) => {
  await mockBaseApi(page);

  await page.goto('/');

  const map = page.locator('.cities__map');
  await expect(map).toHaveClass(/leaflet-container/);
  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(offers.length);
  await expect(map.locator('.leaflet-marker-icon[src*="pin-active.svg"]')).toHaveCount(0);
});

test('Map highlights marker when hovering an offer card on MainPage', async ({ page }) => {
  await mockBaseApi(page);

  await page.goto('/');

  const map = page.locator('.cities__map');
  const secondCard = page.locator('.cities__card').nth(1);

  await secondCard.hover();

  await expect(map.locator('.leaflet-marker-icon[src*="pin-active.svg"]')).toHaveCount(1);

  await page.mouse.move(0, 0);

  await expect(map.locator('.leaflet-marker-icon[src*="pin-active.svg"]')).toHaveCount(0);
});

test('Map renders active offer and nearby markers on OfferPage', async ({ page }) => {
  await mockBaseApi(page);

  await page.route(`${API_URL}/offers/offer-1`, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offerDetails),
    })
  );

  await page.route(`${API_URL}/offers/offer-1/nearby`, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([offers[1]]),
    })
  );

  await page.route(`${API_URL}/comments/offer-1`, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    })
  );

  await page.goto('/offer/offer-1');

  const map = page.locator('.offer__map.leaflet-container');
  await expect(map).toBeVisible();
  await expect(map.locator('.leaflet-marker-icon')).toHaveCount(2);
  await expect(map.locator('.leaflet-marker-icon[src*="pin-active.svg"]')).toHaveCount(1);
});
