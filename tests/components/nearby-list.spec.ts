import { test, expect } from '@playwright/test';

const city = {
  name: 'Paris',
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 13,
  },
};

const location = {
  latitude: 48.8566,
  longitude: 2.3522,
  zoom: 16,
};

const nearbyOffers = [
  {
    id: 'nearby-1',
    title: 'Cozy apartment nearby',
    type: 'apartment',
    price: 120,
    city,
    location,
    isFavorite: false,
    isPremium: true,
    rating: 4.5,
    previewImage: 'img/apartment.jpg',
  },
  {
    id: 'nearby-2',
    title: 'Sunny studio nearby',
    type: 'room',
    price: 85,
    city,
    location,
    isFavorite: false,
    isPremium: false,
    rating: 4,
    previewImage: 'img/studio.jpg',
  },
];

const offerDetails = {
  id: 'offer-1',
  title: 'Main apartment',
  type: 'apartment',
  price: 100,
  city,
  location,
  isFavorite: false,
  isPremium: false,
  rating: 4,
  previewImage: 'img/main-apartment.jpg',
  description: 'Main apartment description.',
  bedrooms: 2,
  goods: ['Wi-Fi'],
  host: {
    name: 'John',
    avatarUrl: 'img/host.jpg',
    isPro: true,
  },
  images: ['img/room.jpg'],
  maxAdults: 4,
};

test('NearbyList should render all nearby offers', async ({ page }) => {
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

  await page.route('**/offers/offer-1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offerDetails),
    });
  });

  await page.route('**/offers/offer-1/nearby', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(nearbyOffers),
    });
  });

  await page.route('**/comments/offer-1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.goto('/offer/offer-1');

  const list = page.locator('.near-places__list');
  const cards = list.locator('.near-places__card');

  await expect(list).toBeVisible();
  await expect(cards).toHaveCount(2);

  await expect(cards.nth(0).locator('.place-card__name'))
    .toHaveText('Cozy apartment nearby');

  await expect(cards.nth(0).locator('.place-card__price-value'))
    .toHaveText('€120');

  await expect(cards.nth(1).locator('.place-card__name'))
    .toHaveText('Sunny studio nearby');

  await expect(cards.nth(1).locator('.place-card__price-value'))
    .toHaveText('€85');
});
