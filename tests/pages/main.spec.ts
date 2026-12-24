import { test, expect, Page } from '@playwright/test';

const offers = [
  {
    id: 'paris-apartment',
    title: 'Expensive apartment',
    type: 'apartment',
    price: 180,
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
  },
  {
    id: 'paris-studio',
    title: 'Cozy studio',
    type: 'studio',
    price: 90,
    city: {
      name: 'Paris',
      location: {
        latitude: 48.8566,
        longitude: 2.3522,
        zoom: 13,
      },
    },
    location: {
      latitude: 48.8600,
      longitude: 2.3500,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: false,
    rating: 4.0,
    previewImage: 'img/studio.jpg',
  },
  {
    id: 'amsterdam-house',
    title: 'Amsterdam house',
    type: 'house',
    price: 120,
    city: {
      name: 'Amsterdam',
      location: {
        latitude: 52.374,
        longitude: 4.88969,
        zoom: 13,
      },
    },
    location: {
      latitude: 52.375,
      longitude: 4.890,
      zoom: 16,
    },
    isFavorite: false,
    isPremium: false,
    rating: 5.0,
    previewImage: 'img/house.jpg',
  },
];

const setupMainPage = async (page: Page) => {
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

  await page.route(
    'https://basemaps.cartocdn.com/**',
    (route) => route.abort()
  );

  await page.goto('/');

  await expect(page.locator('.cities__places-list')).toBeVisible();
};

test('MainPage should display offers for the active city', async ({ page }) => {
  await setupMainPage(page);

  await expect(page.locator('.places__found'))
    .toHaveText('2 places to stay in Paris');

  const cards = page.locator('.cities__card');

  await expect(cards).toHaveCount(2);

  await expect(
    cards.nth(0).locator('.place-card__name')
  ).toHaveText('Expensive apartment');

  await expect(
    cards.nth(1).locator('.place-card__name')
  ).toHaveText('Cozy studio');

  await expect(
    page.locator('.locations__list')
      .getByRole('button', { name: 'Paris' })
  ).toHaveClass(/tabs__item--active/);
});

test('MainPage should update offers when the city changes', async ({ page }) => {
  await setupMainPage(page);

  await page.locator('.locations__list')
    .getByRole('button', { name: 'Amsterdam' })
    .click();

  await expect(page.locator('.places__found'))
    .toHaveText('1 places to stay in Amsterdam');

  const cards = page.locator('.cities__card');

  await expect(cards).toHaveCount(1);

  await expect(
    cards.first().locator('.place-card__name')
  ).toHaveText('Amsterdam house');

  await expect(
    page.locator('.locations__list')
      .getByRole('button', { name: 'Amsterdam' })
  ).toHaveClass(/tabs__item--active/);
});

test('MainPage should sort offers by price from low to high', async ({ page }) => {
  await setupMainPage(page);

  await page.locator('.places__sorting-type').click();

  await page.getByText('Price: low to high', { exact: true }).click();

  const cardNames = page.locator(
    '.cities__card .place-card__name'
  );

  await expect(cardNames.nth(0)).toHaveText('Cozy studio');

  await expect(cardNames.nth(1)).toHaveText('Expensive apartment');

  await expect(page.locator('.places__sorting-type'))
    .toContainText('Price: low to high');
});

test('MainPage should display empty state when the selected city has no offers', async ({ page }) => {
  await setupMainPage(page);

  await page.locator('.locations__list')
    .getByRole('button', { name: 'Cologne' })
    .click();

  await expect(
    page.getByText('No places to stay available')
  ).toBeVisible();

  await expect(page.locator('.cities__card')).toHaveCount(0);

  await expect(
    page.getByText(
      'We could not find any property available at the moment in this city'
    )
  ).toBeVisible();
});
