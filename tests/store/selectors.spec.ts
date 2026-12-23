import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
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
});

test('Selectors should return values from the corresponding state fields', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const selectors = await import('/src/store/selectors.ts');

    const state = {
      offers: {
        activeCity: 'Amsterdam',
        offers: [{ id: 'offer-1' }],
        isOffersDataLoading: false,
        offerDetails: { id: 'offer-2' },
        isOfferDataLoading: true,
        nearbyOffers: [{ id: 'offer-3' }],
        isNearbyOffersDataLoading: false,
        favoriteOffers: [{ id: 'offer-4' }],
        isFavoriteOffersDataLoading: true,
      },
      user: {
        authorizationStatus: 'AUTH',
        userEmail: 'test@example.com',
      },
      reviews: {
        reviews: [{ id: 'review-1' }],
        isReviewsDataLoading: true,
      },
    };

    return {
      activeCity: selectors.selectActiveCity(state as never),
      offers: selectors.selectOffers(state as never),
      isOffersDataLoading: selectors.selectIsOffersDataLoading(state as never),
      authorizationStatus: selectors.selectAuthorizationStatus(state as never),
      userEmail: selectors.selectUserEmail(state as never),
      offerDetails: selectors.selectOfferDetails(state as never),
      isOfferDataLoading: selectors.selectIsOfferDataLoading(state as never),
      nearbyOffers: selectors.selectNearbyOffers(state as never),
      isNearbyOffersDataLoading: selectors.selectIsNearbyOffersDataLoading(state as never),
      favoriteOffers: selectors.selectFavoriteOffers(state as never),
      reviews: selectors.selectReviews(state as never),
      isReviewsDataLoading: selectors.selectIsReviewsDataLoading(state as never),
    };
  });

  expect(result).toEqual({
    activeCity: 'Amsterdam',
    offers: [{ id: 'offer-1' }],
    isOffersDataLoading: false,
    authorizationStatus: 'AUTH',
    userEmail: 'test@example.com',
    offerDetails: { id: 'offer-2' },
    isOfferDataLoading: true,
    nearbyOffers: [{ id: 'offer-3' }],
    isNearbyOffersDataLoading: false,
    favoriteOffers: [{ id: 'offer-4' }],
    reviews: [{ id: 'review-1' }],
    isReviewsDataLoading: true,
  });
});

test('selectOffersByCity should return offers only for the active city', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const { selectOffersByCity } = await import('/src/store/selectors.ts');

    const state = {
      offers: {
        activeCity: 'Paris',
        offers: [
          { id: '1', city: { name: 'Paris' } },
          { id: '2', city: { name: 'Amsterdam' } },
          { id: '3', city: { name: 'Paris' } },
        ],
      },
    };

    return selectOffersByCity(state as never).map((offer) => offer.id);
  });

  expect(result).toEqual(['1', '3']);
});

test('selectSortedOffers should sort offers by the selected sort type', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const { selectSortedOffers } = await import('/src/store/selectors.ts');

    const state = {
      offers: {
        activeCity: 'Paris',
        offers: [
          { id: '1', price: 200, rating: 3, city: { name: 'Paris' } },
          { id: '2', price: 100, rating: 5, city: { name: 'Paris' } },
          { id: '3', price: 150, rating: 4, city: { name: 'Paris' } },
          { id: '4', price: 50, rating: 5, city: { name: 'Amsterdam' } },
        ],
      },
    };

    return {
      lowToHigh: selectSortedOffers(state as never, 'Price: low to high')
        .map((offer) => offer.id),
      highToLow: selectSortedOffers(state as never, 'Price: high to low')
        .map((offer) => offer.id),
      topRated: selectSortedOffers(state as never, 'Top rated first')
        .map((offer) => offer.id),
      popular: selectSortedOffers(state as never, 'Popular')
        .map((offer) => offer.id),
    };
  });

  expect(result).toEqual({
    lowToHigh: ['2', '3', '1'],
    highToLow: ['1', '3', '2'],
    topRated: ['2', '3', '1'],
    popular: ['1', '2', '3'],
  });
});
