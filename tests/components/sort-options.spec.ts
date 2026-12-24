import { test, expect } from '@playwright/test';

const city = {
  name: 'Paris',
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 13,
  },
};

const offersForSort = [
  {
    id: 'offer-cheap',
    title: 'Cheap flat',
    type: 'apartment',
    price: 80,
    city,
    location: { latitude: 48.8566, longitude: 2.3522, zoom: 16 },
    isFavorite: false,
    isPremium: false,
    rating: 3.5,
    previewImage: 'img/1.jpg',
  },
  {
    id: 'offer-expensive',
    title: 'Expensive loft',
    type: 'apartment',
    price: 240,
    city,
    location: { latitude: 48.8606, longitude: 2.3376, zoom: 16 },
    isFavorite: false,
    isPremium: false,
    rating: 5,
    previewImage: 'img/2.jpg',
  },
];

test.beforeEach(async ({ page }) => {
  await page.route('https://basemaps.cartocdn.com/**', (route) => route.abort());

  await page.route('**/login', (route) =>
    route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    })
  );

  await page.route('**/offers', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offersForSort),
    })
  );
});

test('SortOptions opens menu and sorts offers by price low to high', async ({ page }) => {
  await page.goto('/');

  const sortType = page.locator('.places__sorting-type');
  const sortOptions = page.locator('.places__options');

  await expect(sortType).toHaveText('Popular');
  await expect(sortOptions).not.toHaveClass(/places__options--opened/);

  await sortType.click();
  await expect(sortOptions).toHaveClass(/places__options--opened/);

  await sortOptions.getByText('Price: low to high').click();

  await expect(sortType).toHaveText('Price: low to high');
  await expect(sortOptions).not.toHaveClass(/places__options--opened/);

  const titles = page.locator('.cities__card .place-card__name');
  await expect(titles.nth(0)).toHaveText('Cheap flat');
  await expect(titles.nth(1)).toHaveText('Expensive loft');
});

test('SortOptions sorts offers by top rated first', async ({ page }) => {
  await page.goto('/');

  await page.locator('.places__sorting-type').click();
  await page.locator('.places__options').getByText('Top rated first').click();

  const titles = page.locator('.cities__card .place-card__name');
  await expect(titles.nth(0)).toHaveText('Expensive loft');
  await expect(titles.nth(1)).toHaveText('Cheap flat');
});
