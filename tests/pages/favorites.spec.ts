import { test, expect } from '@playwright/test';

const API_URL = 'https://14.design.htmlacademy.pro/six-cities';

const parisFavorite = {
  id: 'paris-1',
  title: 'Cozy Paris apartment',
  type: 'apartment',
  price: 120,
  city: {
    name: 'Paris',
    location: {
      latitude: 48.8566,
      longitude: 2.3522,
      zoom: 10,
    },
  },
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 16,
  },
  isFavorite: true,
  isPremium: false,
  rating: 4.5,
  previewImage: 'img/apartment.jpg',
};

const parisFavorite2 = {
  ...parisFavorite,
  id: 'paris-2',
  title: 'Modern Paris studio',
};

const amsterdamFavorite = {
  ...parisFavorite,
  id: 'amsterdam-1',
  title: 'Amsterdam house',
  city: {
    name: 'Amsterdam',
    location: {
      latitude: 52.374,
      longitude: 4.88969,
      zoom: 10,
    },
  },
};

const notFavorite = {
  ...parisFavorite,
  id: 'paris-3',
  title: 'Not saved apartment',
  isFavorite: false,
};

const mockAuthorizedApi = async (
  page: import('@playwright/test').Page,
  offers: typeof parisFavorite[]
) => {
  await page.route(`${API_URL}/login`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        email: 'test@example.com',
        token: 'test-token',
      }),
    });
  });

  await page.route(`${API_URL}/offers`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offers),
    });
  });

  await page.route(`${API_URL}/favorite`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offers.filter((offer) => offer.isFavorite)),
    });
  });
};

test('FavoritesPage should display favorite offers grouped by city', async ({ page }) => {
  await mockAuthorizedApi(page, [
    parisFavorite,
    parisFavorite2,
    amsterdamFavorite,
    notFavorite,
  ]);

  await page.goto('/favorites');

  await expect(page.locator('.favorites__title')).toHaveText('Saved listing');

  const cityGroups = page.locator('.favorites__locations-items');

  await expect(cityGroups).toHaveCount(2);

  await expect(
    cityGroups.filter({ hasText: 'Paris' })
  ).toHaveCount(1);

  await expect(
    cityGroups.filter({ hasText: 'Amsterdam' })
  ).toHaveCount(1);

  await expect(
    page.getByRole('heading', { name: 'Cozy Paris apartment' })
  ).toBeVisible();

  await expect(
    page.getByRole('heading', { name: 'Modern Paris studio' })
  ).toBeVisible();

  await expect(
    page.getByRole('heading', { name: 'Amsterdam house' })
  ).toBeVisible();

  await expect(
    page.getByRole('heading', { name: 'Not saved apartment' })
  ).toHaveCount(0);
});

test('FavoritesPage should display no offer cards when favorites list is empty', async ({ page }) => {
  await mockAuthorizedApi(page, []);

  await page.goto('/favorites');

  await expect(page.locator('.favorites__status')).toHaveText(
    'Nothing yet saved.'
  );
  await expect(page.locator('.favorites__locations-items')).toHaveCount(0);
  await expect(page.locator('.favorites__places')).toHaveCount(0);
});

test('FavoritesPage should remove offer from favorites and update header counter', async ({ page }) => {
  let favorites = [parisFavorite, amsterdamFavorite];

  await page.route(`${API_URL}/login`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        email: 'test@example.com',
        token: 'test-token',
      }),
    });
  });

  await page.route(`${API_URL}/offers`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(favorites),
    });
  });

  await page.route(`${API_URL}/favorite`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(favorites),
    });
  });

  await page.route(`${API_URL}/favorite/paris-1/0`, async (route) => {
    favorites = [amsterdamFavorite];
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ...parisFavorite, isFavorite: false }),
    });
  });

  await page.goto('/favorites');

  await expect(page.locator('.header__favorite-count')).toHaveText('2');

  const parisCard = page
    .locator('.favorites__places')
    .filter({ hasText: 'Cozy Paris apartment' });

  await parisCard.getByRole('button', { name: 'In bookmarks' }).click();

  await expect(
    page.getByRole('heading', { name: 'Cozy Paris apartment' })
  ).toHaveCount(0);
  await expect(page.locator('.header__favorite-count')).toHaveText('1');
});
