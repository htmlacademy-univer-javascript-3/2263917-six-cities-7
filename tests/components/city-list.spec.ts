import { test, expect } from '@playwright/test';

test('CityList should render all cities and highlight the active city', async ({ page }) => {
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

  await page.goto('/');

  const cityList = page.locator('.locations__list');
  const cityLinks = cityList.locator('.locations__item-link');

  await expect(cityList).toBeVisible();

  await expect(cityLinks).toHaveText([
    'Paris',
    'Cologne',
    'Brussels',
    'Amsterdam',
    'Hamburg',
    'Dusseldorf',
  ]);

  await expect(cityList.locator('.tabs__item--active')).toHaveText('Paris');
});
