import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('offersReducer should update offer details loading status', async ({ page }) => {
  const isLoading = await page.evaluate(async () => {
    const [{ offersReducer }, { setOfferDataLoadingStatus }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return offersReducer(
      undefined,
      setOfferDataLoadingStatus(true)
    ).isOfferDataLoading;
  });

  expect(isLoading).toBe(true);
});

test('offersReducer should update nearby offers loading status', async ({ page }) => {
  const isLoading = await page.evaluate(async () => {
    const [{ offersReducer }, { setNearbyOffersDataLoadingStatus }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return offersReducer(
      undefined,
      setNearbyOffersDataLoadingStatus(true)
    ).isNearbyOffersDataLoading;
  });

  expect(isLoading).toBe(true);
});

test('offersReducer should update favorite offers loading status', async ({ page }) => {
  const isLoading = await page.evaluate(async () => {
    const [{ offersReducer }, { setFavoriteOffersDataLoadingStatus }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return offersReducer(
      undefined,
      setFavoriteOffersDataLoadingStatus(true)
    ).isFavoriteOffersDataLoading;
  });

  expect(isLoading).toBe(true);
});
