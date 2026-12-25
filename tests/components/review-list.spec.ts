import { test, expect, Page } from '@playwright/test';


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

const createReview = (index: number) => ({
  id: `review-${index}`,
  user: {
    name: `Reviewer ${index}`,
    avatarUrl: `img/user-${index}.jpg`,
    isPro: false,
  },
  rating: 5,
  comment: `Review number ${index}`,
  date: `2026-12-${String(index).padStart(2, '0')}T12:00:00.000Z`,
});

const setupPage = async (
  page: Page,
  reviews: ReturnType<typeof createReview>[]
) => {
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
      body: JSON.stringify(reviews),
    });
  });

  await page.goto('/offer/offer-1');
};

test('ReviewList should sort reviews and show only 10', async ({ page }) => {
  const reviews = Array.from({ length: 11 }, (_, index) =>
    createReview(index + 1)
  );

  await setupPage(page, reviews);

  const reviewItems = page.locator('.reviews__item');

  await expect(reviewItems).toHaveCount(10);

  await expect(
    reviewItems.first().locator('.reviews__user-name')
  ).toHaveText('Reviewer 11');

  await expect(
    reviewItems.last().locator('.reviews__user-name')
  ).toHaveText('Reviewer 2');

  await expect(
    page.locator('.reviews__amount')
  ).toHaveText('11');
});

test('ReviewList should show zero reviews when there are no reviews', async ({ page }) => {
  await setupPage(page, []);

  await expect(page.locator('.offer__reviews')).toBeVisible();
  await expect(page.locator('.reviews__amount')).toHaveText('0');
  await expect(page.locator('.reviews__item')).toHaveCount(0);
});
