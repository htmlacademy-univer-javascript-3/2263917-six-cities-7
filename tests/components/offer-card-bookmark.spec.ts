import { test, expect } from '@playwright/test';

const city = {
  name: 'Paris',
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 13,
  },
};

const offer = {
  id: 'offer-card-1',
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
  previewImage: 'img/beautiful-apartment.jpg',
};

const mockAuthorizedUser = async (
  page: import('@playwright/test').Page
) => {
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
};

test('OfferCard should redirect unauthorized user to login when bookmark is clicked', async ({ page }) => {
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

  await page.goto('/');

  const bookmarkButton = page.getByRole('button', {
    name: 'To bookmarks',
  });

  await expect(bookmarkButton).toBeVisible();
  await bookmarkButton.click();

  await expect(page).toHaveURL(/\/login$/);
});

test('OfferCard should add offer to favorites for authorized user', async ({ page }) => {
  await mockAuthorizedUser(page);

  await page.route('**/offers', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([offer]),
    });
  });

  const favoriteOffer = {
    ...offer,
    isFavorite: true,
  };

  let favoriteOffers: typeof favoriteOffer[] = [];

  await page.route('**/favorite/offer-card-1/1', async (route) => {
    favoriteOffers = [favoriteOffer];

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(favoriteOffer),
    });
  });

  await page.route('**/favorite', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(favoriteOffers),
    });
  });

  await page.goto('/');

  await page.getByRole('button', {
    name: 'To bookmarks',
  }).click();

  await expect(page).toHaveURL(/\/$/);

  await expect(
    page.getByRole('button', { name: 'In bookmarks' })
  ).toBeVisible();
});

test('OfferCard should remove offer from favorites for authorized user', async ({ page }) => {
  await mockAuthorizedUser(page);

  const favoriteOffer = {
    ...offer,
    isFavorite: true,
  };

  let favoriteOffers = [favoriteOffer];

  await page.route('**/offers', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([favoriteOffer]),
    });
  });

  await page.route('**/favorite/offer-card-1/0', async (route) => {
    favoriteOffers = [];

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offer),
    });
  });

  await page.route('**/favorite', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(favoriteOffers),
    });
  });

  await page.goto('/');

  await page.getByRole('button', {
    name: 'In bookmarks',
  }).click();

  await expect(
    page.getByRole('button', { name: 'To bookmarks' })
  ).toBeVisible();
});
