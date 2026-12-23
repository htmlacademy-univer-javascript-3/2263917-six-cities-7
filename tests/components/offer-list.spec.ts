import { test, expect } from '@playwright/test';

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
    title: 'Beautiful apartment',
    type: 'apartment',
    price: 150,
    city,
    location: {
      latitude: 48.8566,
      longitude: 2.3522,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: true,
    rating: 4.5,
    previewImage: 'img/apartment.jpg',
  },
  {
    id: 'offer-2',
    title: 'Cozy studio',
    type: 'room',
    price: 85,
    city,
    location: {
      latitude: 48.8570,
      longitude: 2.3530,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: false,
    rating: 4,
    previewImage: 'img/studio.jpg',
  },
];

test('OfferList should render all offers', async ({ page }) => {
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
      body: JSON.stringify(offers),
    });
  });

  await page.goto('/');

  const list = page.locator('.cities__places-list');
  const cards = list.locator('.cities__card');

  await expect(list).toBeVisible();
  await expect(cards).toHaveCount(2);

  await expect(cards.nth(0).locator('.place-card__name'))
    .toHaveText('Beautiful apartment');

  await expect(cards.nth(1).locator('.place-card__name'))
    .toHaveText('Cozy studio');

  await expect(cards.nth(0).locator('.place-card__price-value'))
    .toHaveText('€150');

  await expect(cards.nth(1).locator('.place-card__price-value'))
    .toHaveText('€85');
});
