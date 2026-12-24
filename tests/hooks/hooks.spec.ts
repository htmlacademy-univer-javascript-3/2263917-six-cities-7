import { test, expect } from '@playwright/test';

test('Redux hooks should read initial city and dispatch city change on MainPage', async ({ page }) => {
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
      body: JSON.stringify([]),
    })
  );

  await page.goto('/');

  const cityList = page.locator('.locations__list');
  await expect(cityList.locator('.tabs__item--active')).toHaveText('Paris');

  await cityList.getByRole('button', { name: 'Amsterdam' }).click();

  await expect(cityList.locator('.tabs__item--active')).toHaveText('Amsterdam');
  await expect(page.locator('.cities__status')).toHaveText('No places to stay available');
});
