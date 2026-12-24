import { test, expect } from '@playwright/test';

const offer = {
  id: 'offer-1',
  title: 'Beautiful apartment',
  type: 'apartment',
  price: 120,
  city: {
    name: 'Paris',
    location: {
      latitude: 48.8566,
      longitude: 2.3522,
      zoom: 13,
    },
  },
  location: {
    latitude: 48.8566,
    longitude: 2.3522,
    zoom: 16,
  },
  isFavorite: false,
  isPremium: true,
  rating: 4.5,
  previewImage: 'img/apartment.jpg',
};

const favoriteOffer = {
  ...offer,
  id: 'favorite-1',
  title: 'Cozy apartment',
  isFavorite: true,
};

const offerDetails = {
  ...offer,
  description: 'A beautiful apartment in Paris.',
  bedrooms: 2,
  goods: ['Wi-Fi', 'Kitchen'],
  host: {
    name: 'John',
    avatarUrl: 'img/host.jpg',
    isPro: true,
  },
  images: ['img/room.jpg'],
  maxAdults: 4,
};

const review = {
  id: 'review-1',
  user: {
    name: 'Alice',
    avatarUrl: 'img/alice.jpg',
    isPro: false,
  },
  rating: 5,
  comment: 'Wonderful apartment!',
  date: '2026-12-20T12:00:00.000Z',
};

test.describe('Async actions', () => {
  test('fetchOffersAction loads offers', async ({ page }) => {
    await page.route('**/offers', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([offer]),
      });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
      const [{ fetchOffersAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
      ]);

      await store.dispatch(fetchOffersAction());

      return {
        offers: store.getState().offers.offers,
        isLoading: store.getState().offers.isOffersDataLoading,
      };
    });

    expect(result.offers).toHaveLength(1);
    expect(result.offers[0].id).toBe('offer-1');
    expect(result.offers[0].title).toBe('Beautiful apartment');
    expect(result.isLoading).toBe(false);
  });

  test('fetchFavoriteOffersAction loads favorite offers', async ({ page }) => {
    await page.route('**/favorite', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([favoriteOffer]),
      });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
      const [{ fetchFavoriteOffersAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
      ]);

      await store.dispatch(fetchFavoriteOffersAction());

      return {
        offers: store.getState().offers.favoriteOffers,
        isLoading: store.getState().offers.isFavoriteOffersDataLoading,
      };
    });

    expect(result.offers).toHaveLength(1);
    expect(result.offers[0].id).toBe('favorite-1');
    expect(result.offers[0].isFavorite).toBe(true);
    expect(result.isLoading).toBe(false);
  });

  test('fetchOfferAction loads offer details', async ({ page }) => {
    await page.route('**/offers/offer-1', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(offerDetails),
      });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
      const [{ fetchOfferAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
      ]);

      const actionResult = await store.dispatch(fetchOfferAction('offer-1'));

      return {
        details: store.getState().offers.offerDetails,
        isLoading: store.getState().offers.isOfferDataLoading,
        returnedData: actionResult.payload,
      };
    });

    expect(result.details?.id).toBe('offer-1');
    expect(result.details?.description).toBe(
      'A beautiful apartment in Paris.'
    );
    expect(result.isLoading).toBe(false);
    expect(result.returnedData).toEqual(offerDetails);
  });

  test('fetchNearbyOffersAction loads nearby offers', async ({ page }) => {
    await page.route('**/offers/offer-1/nearby', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([favoriteOffer]),
      });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
      const [{ fetchNearbyOffersAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
      ]);

      await store.dispatch(fetchNearbyOffersAction('offer-1'));

      return {
        offers: store.getState().offers.nearbyOffers,
        isLoading: store.getState().offers.isNearbyOffersDataLoading,
      };
    });

    expect(result.offers).toHaveLength(1);
    expect(result.offers[0].id).toBe('favorite-1');
    expect(result.isLoading).toBe(false);
  });

  test('fetchReviewsAction loads reviews', async ({ page }) => {
    await page.route('**/comments/offer-1', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([review]),
      });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
      const [{ fetchReviewsAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
      ]);

      await store.dispatch(fetchReviewsAction('offer-1'));

      return {
        reviews: store.getState().reviews.reviews,
        isLoading: store.getState().reviews.isReviewsDataLoading,
      };
    });

    expect(result.reviews).toHaveLength(1);
    expect(result.reviews[0].id).toBe('review-1');
    expect(result.reviews[0].comment).toBe('Wonderful apartment!');
    expect(result.isLoading).toBe(false);
  });

  test('postReviewAction sends and adds a review', async ({ page }) => {
    let requestBody: unknown;

    await page.route('**/comments/offer-1', async (route) => {
      requestBody = route.request().postDataJSON();

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(review),
      });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
      const [{ postReviewAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
      ]);

      const actionResult = await store.dispatch(
        postReviewAction({
          offerId: 'offer-1',
          reviewData: {
            comment: 'Wonderful apartment!',
            rating: 5,
          },
        })
      );

      return {
        reviews: store.getState().reviews.reviews,
        returnedData: actionResult.payload,
      };
    });

    expect(requestBody).toEqual({
      comment: 'Wonderful apartment!',
      rating: 5,
    });
    expect(result.reviews).toHaveLength(1);
    expect(result.reviews[0].id).toBe('review-1');
    expect(result.returnedData).toEqual(review);
  });

  test('toggleFavoriteAction updates favorite status', async ({ page }) => {
    await page.route('**/favorite/offer-1/1', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          ...offer,
          isFavorite: true,
        }),
      });
    });

    await page.route('**/favorite', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            ...offer,
            isFavorite: true,
          },
        ]),
      });
    });

    await page.goto('/');

    const favoriteReload = page.waitForResponse((response) =>
      response.url().endsWith('/favorite') &&
      response.request().method() === 'GET'
    );

    const result = await page.evaluate(async (offerData) => {
    const [
        { toggleFavoriteAction },
        { store },
        { fillOffers },
    ] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
        import('/src/store/action.ts'),
    ]);

    store.dispatch(fillOffers([offerData]));

    await store.dispatch(
        toggleFavoriteAction({
        offerId: 'offer-1',
        status: 1,
        })
    );

    return store.getState().offers.offers;
    }, offer);

    await favoriteReload;

    const favoriteOffers = await page.evaluate(async () => {
      const { store } = await import('/src/store/index.ts');

      return store.getState().offers.favoriteOffers;
    });

    expect(result[0].isFavorite).toBe(true);
    expect(favoriteOffers).toHaveLength(1);
    expect(favoriteOffers[0].isFavorite).toBe(true);
  });

  test('checkAuthAction sets authorized user data', async ({ page }) => {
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

    await page.route('**/favorite', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
      const [{ checkAuthAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
      ]);

      await store.dispatch(checkAuthAction());

      return store.getState().user;
    });

    expect(result.authorizationStatus).toBe('AUTH');
    expect(result.userEmail).toBe('test@example.com');
  });

  test('checkAuthAction handles 401 response', async ({ page }) => {
    await page.route('**/login', async (route) => {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Unauthorized' }),
      });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
      const [{ checkAuthAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
      ]);

      await store.dispatch(checkAuthAction());

      return store.getState().user;
    });

    expect(result.authorizationStatus).toBe('NO_AUTH');
    expect(result.userEmail).toBe(null);
  });

  test('fetchOfferAction returns 404 when offer is not found', async ({ page }) => {
    await page.route('**/offers/offer-1', async (route) => {
        await route.fulfill({
        status: 404,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Not Found' }),
        });
    });

    await page.goto('/');

    const result = await page.evaluate(async () => {
        const [{ fetchOfferAction }, { store }] = await Promise.all([
        import('/src/store/api-actions.ts'),
        import('/src/store/index.ts'),
        ]);

        const actionResult = await store.dispatch(fetchOfferAction('offer-1'));

        return {
        isRejected: fetchOfferAction.rejected.match(actionResult),
        payload: actionResult.payload,
        isLoading: store.getState().offers.isOfferDataLoading,
        };
    });

    expect(result.isRejected).toBe(true);
    expect(result.payload).toBe(404);
    expect(result.isLoading).toBe(false);
    });

    test('loginAction saves token, sets auth state and loads favorites', async ({ page }) => {
      await page.route('**/login', async (route) => {
        if (route.request().method() === 'POST') {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
              email: 'user@example.com',
              token: 'secret-token',
            }),
          });
          return;
        }

        await route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({}),
        });
      });

      await page.route('**/favorite', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([favoriteOffer]),
        });
      });

      await page.goto('/');

      const favoriteReload = page.waitForResponse(
        (response) =>
          response.url().endsWith('/favorite') &&
          response.request().method() === 'GET'
      );

      const result = await page.evaluate(async () => {
        const [{ loginAction }, { store }] = await Promise.all([
          import('/src/store/api-actions.ts'),
          import('/src/store/index.ts'),
        ]);

        await store.dispatch(
          loginAction({
            email: 'user@example.com',
            password: 'password1',
          })
        );

        return {
          user: store.getState().user,
          token: window.localStorage.getItem('six-cities-token'),
        };
      });

      await favoriteReload;

      const favoritesCount = await page.evaluate(async () => {
        const { store } = await import('/src/store/index.ts');
        return store.getState().offers.favoriteOffers.length;
      });

      expect(result.token).toBe('secret-token');
      expect(result.user).toEqual({
        authorizationStatus: 'AUTH',
        userEmail: 'user@example.com',
      });
      expect(favoritesCount).toBe(1);
    });

    test('logoutAction drops token and resets user state', async ({ page }) => {
      await page.route('**/login', async (route) => {
        await route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({}),
        });
      });

      await page.goto('/');

      const result = await page.evaluate(async () => {
        const [{ logoutAction }, { store }] = await Promise.all([
          import('/src/store/api-actions.ts'),
          import('/src/store/index.ts'),
        ]);

        window.localStorage.setItem('six-cities-token', 'secret-token');
        store.dispatch(logoutAction());

        return {
          user: store.getState().user,
          token: window.localStorage.getItem('six-cities-token'),
        };
      });

      expect(result.token).toBeNull();
      expect(result.user).toEqual({
        authorizationStatus: 'NO_AUTH',
        userEmail: null,
      });
    });
});
