import { test, expect } from '@playwright/test';

const mockMainPage = async (page: import('@playwright/test').Page) => {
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
};

test('CityList should render all cities and highlight the active city', async ({ page }) => {
  await mockMainPage(page);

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

test('CityList should change active city when another city is clicked', async ({ page }) => {
  await mockMainPage(page);

  const cityList = page.locator('.locations__list');
  const cologneLink = cityList.getByRole('link', { name: 'Cologne' });

  await cologneLink.click();

  await expect(cityList.locator('.tabs__item--active')).toHaveText('Cologne');

  await expect(cologneLink).toHaveClass(/tabs__item--active/);

  await expect(page).toHaveURL('/');
});
