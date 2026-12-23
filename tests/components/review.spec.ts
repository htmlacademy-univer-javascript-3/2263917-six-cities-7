import { test, expect } from '@playwright/test';

const offer = {
  id: 'offer-1',
  title: 'Beautiful apartment',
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
  description: 'A beautiful apartment in Paris.',
  bedrooms: 2,
  goods: ['Wi-Fi', 'Kitchen'],
  host: {
    name: 'Host',
    avatarUrl: 'img/host.jpg',
    isPro: true,
  },
  images: ['img/room.jpg'],
  maxAdults: 4,
};

const review = {
  id: 'review-1',
  user: {
    name: 'John',
    avatarUrl: 'img/john.jpg',
    isPro: true,
  },
  rating: 5,
  comment: 'Great place!',
  date: '2026-12-20T12:00:00.000Z',
};

test('Review should render review information', async ({ page }) => {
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
      body: JSON.stringify([offer]),
    });
  });

  await page.route('**/offers/offer-1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offer),
    });
  });

  await page.route('**/offers/offer-1/nearby', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.route('**/comments/offer-1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([review]),
    });
  });

  await page.goto('/offer/offer-1');

  const reviewItem = page.locator('.reviews__item');

  await expect(reviewItem).toBeVisible();
  await expect(reviewItem.locator('.reviews__user-name')).toHaveText('John');
  await expect(reviewItem.locator('.reviews__text')).toHaveText('Great place!');

  await expect(reviewItem.locator('img')).toHaveAttribute(
    'src',
    'img/john.jpg'
  );

  await expect(reviewItem.locator('time')).toHaveAttribute(
    'datetime',
    review.date
  );

  await expect(reviewItem.locator('time')).toHaveText('December 2026');

  await expect(
    reviewItem.locator('.reviews__stars > span').first()
  ).toHaveAttribute('style', 'width: 100%;');
});
