import { test, expect } from '@playwright/test';

const nearbyOffer = {
  id: 'nearby-1',
  title: 'Cozy apartment nearby',
  type: 'apartment',
  price: 120,
  city: {
    name: 'Paris',
    location: {
      latitude: 48.8566,
      longitude: 2.3522,
      zoom: 13,
    },
  },
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 16,
  },
  isFavorite: false,
  isPremium: true,
  rating: 4.5,
  previewImage: 'img/apartment.jpg',
};

const offerDetails = {
  id: 'offer-1',
  title: 'Main apartment',
  type: 'apartment',
  price: 100,
  city: nearbyOffer.city,
  location: nearbyOffer.location,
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

test('NearbyCard should render offer information', async ({ page }) => {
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
      body: JSON.stringify([nearbyOffer]),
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

  const card = page.locator('.near-places__card');

  await expect(card).toBeVisible();
  await expect(card.locator('.place-card__name')).toHaveText(
    'Cozy apartment nearby'
  );
  await expect(card.locator('.place-card__price-value')).toHaveText('€120');
  await expect(card.locator('.place-card__type')).toHaveText('apartment');
  await expect(card.locator('.place-card__mark')).toContainText('Premium');
  await expect(card.getByRole('img', { name: 'Place image' })).toHaveAttribute(
    'src',
    'img/apartment.jpg'
  );
  await expect(card.locator('.place-card__stars span').first()).toHaveAttribute(
    'style',
    'width: 100%;'
  );
});
