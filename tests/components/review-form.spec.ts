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

test('ReviewForm should render its initial state', async ({ page }) => {
  await page.route('**/login', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        email: 'test@example.com',
        token: 'test-token',
      }),
    });
  });

  await page.route('**/favorite', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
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
      body: JSON.stringify([]),
    });
  });

  await page.goto('/offer/offer-1');

  const form = page.locator('.reviews__form');

  await expect(form).toBeVisible();

  await expect(form.locator('input[type="radio"]')).toHaveCount(5);

  await expect(form.locator('textarea')).toBeVisible();
  await expect(form.locator('textarea')).toHaveValue('');

  await expect(
    form.getByRole('button', { name: 'Submit' })
  ).toBeDisabled();

  await expect(form.locator('.reviews__label')).toHaveText('Your comment');
});
