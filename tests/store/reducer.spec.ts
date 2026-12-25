import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('should combine all reducers into one state', async ({ page }) => {
  const state = await page.evaluate(async () => {
    const { reducer } = await import('/src/store/reducer.ts');

    return reducer(undefined, { type: 'UNKNOWN_ACTION' });
  });

  expect(state).toEqual({
    offers: {
      activeCity: 'Paris',
      offers: [],
      isOffersDataLoading: true,
      offerDetails: null,
      isOfferDataLoading: false,
      nearbyOffers: [],
      isNearbyOffersDataLoading: false,
      favoriteOffers: [],
      isFavoriteOffersDataLoading: false,
    },
    user: {
      authorizationStatus: 'UNKNOWN',
      userEmail: null,
    },
    reviews: {
      reviews: [],
      isReviewsDataLoading: false,
    },
    serverError: {
      isServerError: false,
    },
  });
});
