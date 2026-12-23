import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('should return initial state', async ({ page }) => {
  const state = await page.evaluate(async () => {
    const { offersReducer } = await import('/src/store/offers-reducer.ts');

    return offersReducer(undefined, { type: 'UNKNOWN_ACTION' });
  });

  expect(state).toEqual({
    activeCity: 'Paris',
    offers: [],
    isOffersDataLoading: true,
    offerDetails: null,
    isOfferDataLoading: false,
    nearbyOffers: [],
    isNearbyOffersDataLoading: false,
    favoriteOffers: [],
    isFavoriteOffersDataLoading: false,
  });
});

test('should change active city', async ({ page }) => {
  const activeCity = await page.evaluate(async () => {
    const [{ offersReducer }, { changeCity }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return offersReducer(undefined, changeCity('Amsterdam')).activeCity;
  });

  expect(activeCity).toBe('Amsterdam');
});

test('should fill offers', async ({ page }) => {
  const offersCount = await page.evaluate(async () => {
    const [{ offersReducer }, { fillOffers }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    const state = offersReducer(undefined, fillOffers([
      { id: '1' } as never,
      { id: '2' } as never,
    ]));

    return state.offers.length;
  });

  expect(offersCount).toBe(2);
});

test('should update offers loading status', async ({ page }) => {
  const isLoading = await page.evaluate(async () => {
    const [{ offersReducer }, { setOffersDataLoadingStatus }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return offersReducer(
      undefined,
      setOffersDataLoadingStatus(false)
    ).isOffersDataLoading;
  });

  expect(isLoading).toBe(false);
});

test('should update offer details loading status', async ({ page }) => {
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

test('should update nearby offers loading status', async ({ page }) => {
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

test('should update favorite offers loading status', async ({ page }) => {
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

test('should fill offer details', async ({ page }) => {
  const offerTitle = await page.evaluate(async () => {
    const [{ offersReducer }, { fillOfferDetails }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    const details = {
      id: '1',
      title: 'Nice apartment',
      type: 'apartment',
      price: 120,
      city: {
        name: 'Paris',
        location: { latitude: 48.8566, longitude: 2.3522, zoom: 13 },
      },
      location: { latitude: 48.8566, longitude: 2.3522, zoom: 13 },
      isFavorite: false,
      isPremium: true,
      rating: 4.5,
      description: 'A nice apartment',
      bedrooms: 2,
      goods: ['Wi-Fi'],
      host: {
        name: 'John',
        avatarUrl: '/avatar.jpg',
        isPro: true,
      },
      images: ['/image.jpg'],
      maxAdults: 3,
    };

    return offersReducer(
      undefined,
      fillOfferDetails(details)
    ).offerDetails?.title;
  });

  expect(offerTitle).toBe('Nice apartment');
});

test('should fill nearby offers', async ({ page }) => {
  const offersCount = await page.evaluate(async () => {
    const [{ offersReducer }, { fillNearbyOffers }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    const offers = [
      { id: '1' },
      { id: '2' },
    ] as never[];

    return offersReducer(
      undefined,
      fillNearbyOffers(offers)
    ).nearbyOffers.length;
  });

  expect(offersCount).toBe(2);
});

test('should fill favorite offers', async ({ page }) => {
  const offersCount = await page.evaluate(async () => {
    const [{ offersReducer }, { fillFavoriteOffers }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    const offers = [
      { id: '1' },
      { id: '2' },
    ] as never[];

    return offersReducer(
      undefined,
      fillFavoriteOffers(offers)
    ).favoriteOffers.length;
  });

  expect(offersCount).toBe(2);
});

test('should update favorite offer in offers, nearby offers and offer details', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const [{ offersReducer }, {
      fillOffers,
      fillNearbyOffers,
      fillOfferDetails,
      updateFavoriteOffer,
    }] = await Promise.all([
      import('/src/store/offers-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    const baseOffer = {
      id: '1',
      title: 'Nice apartment',
      type: 'apartment',
      price: 120,
      city: {
        name: 'Paris',
        location: { latitude: 48.8566, longitude: 2.3522, zoom: 13 },
      },
      location: { latitude: 48.8566, longitude: 2.3522, zoom: 13 },
      isFavorite: false,
      isPremium: true,
      rating: 4.5,
      previewImage: '/preview.jpg',
    };

    const details = {
      ...baseOffer,
      description: 'A nice apartment',
      bedrooms: 2,
      goods: ['Wi-Fi'],
      host: {
        name: 'John',
        avatarUrl: '/avatar.jpg',
        isPro: true,
      },
      images: ['/image.jpg'],
      maxAdults: 3,
    };

    const updatedOffer = {
      ...baseOffer,
      isFavorite: true,
    };

    let state = offersReducer(undefined, fillOffers([baseOffer]));
    state = offersReducer(state, fillNearbyOffers([baseOffer]));
    state = offersReducer(state, fillOfferDetails(details));
    state = offersReducer(state, updateFavoriteOffer(updatedOffer));

    return {
      offersFavorite: state.offers[0].isFavorite,
      nearbyFavorite: state.nearbyOffers[0].isFavorite,
      detailsFavorite: state.offerDetails?.isFavorite,
      detailsTitle: state.offerDetails?.title,
    };
  });

  expect(result).toEqual({
    offersFavorite: true,
    nearbyFavorite: true,
    detailsFavorite: true,
    detailsTitle: 'Nice apartment',
  });
});
