import { test, expect } from '@playwright/test';

const offer = {
  id: 'offer-card-1',
  title: 'Beautiful apartment',
  type: 'apartment',
  price: 150,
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
  previewImage: 'img/beautiful-apartment.jpg',
};

test('OfferCard should activate when mouse enters the card', async ({ page }) => {
  await page.route('**/login', (route) =>
    route.fulfill({ status: 401, contentType: 'application/json', body: '{}' })
  );
  await page.route('**/offers', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([offer]),
    })
  );

  await page.goto('/');

  const card = page.locator('.cities__card').first();
  await card.hover();

  await expect(card).toHaveClass(/place-card--active/);
});

test('OfferCard should deactivate when mouse leaves the card', async ({ page }) => {
  await page.route('**/login', (route) =>
    route.fulfill({ status: 401, contentType: 'application/json', body: '{}' })
  );
  await page.route('**/offers', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([offer]),
    })
  );

  await page.goto('/');

  const card = page.locator('.cities__card').first();
  await card.hover();
  await expect(card).toHaveClass(/place-card--active/);

  await page.mouse.move(0, 0);
  await expect(card).not.toHaveClass(/place-card--active/);
});
