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
  const cityButtons = cityList.getByRole('button');

  await expect(cityList).toBeVisible();

  await expect(cityButtons).toHaveText([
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
  const cologneButton = cityList.getByRole('button', { name: 'Cologne' });

  await cologneButton.click();

  await expect(cityList.locator('.tabs__item--active')).toHaveText('Cologne');

  await expect(cologneButton).toHaveClass(/tabs__item--active/);

  await expect(page).toHaveURL('/');
});
