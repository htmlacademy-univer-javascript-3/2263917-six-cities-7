import { test, expect } from '@playwright/test';

test('fetchOffersAction should reset loading status after an error', async ({ page }) => {
  await page.route('**/offers', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  await page.goto('/');

  const result = await page.evaluate(async () => {
    const [{ fetchOffersAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(fetchOffersAction());

    return {
      isLoading: store.getState().offers.isOffersDataLoading,
      status: actionResult.meta.requestStatus,
    };
  });

  expect(result.isLoading).toBe(false);
  expect(result.status).toBe('rejected');
});

test('fetchFavoriteOffersAction should reset loading status after an error', async ({ page }) => {
  await page.route('**/favorite', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  await page.goto('/');

  const result = await page.evaluate(async () => {
    const [{ fetchFavoriteOffersAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(fetchFavoriteOffersAction());

    return {
      isLoading: store.getState().offers.isFavoriteOffersDataLoading,
      status: actionResult.meta.requestStatus,
    };
  });

  expect(result.isLoading).toBe(false);
  expect(result.status).toBe('rejected');
});

test('fetchOfferAction should reset loading status after an error', async ({ page }) => {
  await page.route('**/offers/offer-1', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  await page.goto('/');

  const result = await page.evaluate(async () => {
    const [{ fetchOfferAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(fetchOfferAction('offer-1'));

    return {
      isLoading: store.getState().offers.isOfferDataLoading,
      status: actionResult.meta.requestStatus,
    };
  });

  expect(result.isLoading).toBe(false);
  expect(result.status).toBe('rejected');
});

test('fetchNearbyOffersAction should reset loading status after an error', async ({ page }) => {
  await page.route('**/offers/offer-1/nearby', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  await page.goto('/');

  const result = await page.evaluate(async () => {
    const [{ fetchNearbyOffersAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(fetchNearbyOffersAction('offer-1'));

    return {
      isLoading: store.getState().offers.isNearbyOffersDataLoading,
      status: actionResult.meta.requestStatus,
    };
  });

  expect(result.isLoading).toBe(false);
  expect(result.status).toBe('rejected');
});

test('fetchReviewsAction should reset loading status after an error', async ({ page }) => {
  await page.route('**/comments/offer-1', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  await page.goto('/');

  const result = await page.evaluate(async () => {
    const [{ fetchReviewsAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(fetchReviewsAction('offer-1'));

    return {
      isLoading: store.getState().reviews.isReviewsDataLoading,
      status: actionResult.meta.requestStatus,
    };
  });

  expect(result.isLoading).toBe(false);
  expect(result.status).toBe('rejected');
});

test('loginAction should be rejected when the server returns an error', async ({ page }) => {
  await page.goto('/');

  await page.route('**/login', (route) => {
    if (route.request().method() === 'POST') {
      return route.fulfill({ status: 500, body: 'Server error' });
    }

    return route.continue();
  });

  const result = await page.evaluate(async () => {
    const [{ loginAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(loginAction({
      email: 'test@example.com',
      password: 'password',
    }));

    return actionResult.meta.requestStatus;
  });

  expect(result).toBe('rejected');
});

test('postReviewAction should be rejected when the server returns an error', async ({ page }) => {
  await page.goto('/');

  await page.route('**/comments/offer-1', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  const result = await page.evaluate(async () => {
    const [{ postReviewAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(postReviewAction({
      offerId: 'offer-1',
      reviewData: {
        comment: 'Very nice place!',
        rating: 5,
      },
    }));

    return {
      status: actionResult.meta.requestStatus,
      reviewsCount: store.getState().reviews.reviews.length,
    };
  });

  expect(result.status).toBe('rejected');
  expect(result.reviewsCount).toBe(0);
});

test('toggleFavoriteAction should be rejected when the server returns an error', async ({ page }) => {
  await page.goto('/');

  await page.route('**/favorite/offer-1/1', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  const result = await page.evaluate(async () => {
    const [{ toggleFavoriteAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(toggleFavoriteAction({
      offerId: 'offer-1',
      status: 1,
    }));

    return actionResult.meta.requestStatus;
  });

  expect(result).toBe('rejected');
});

test('checkAuthAction should be rejected when the server returns an unexpected error', async ({ page }) => {
  await page.goto('/');

  await page.route('**/login', (route) =>
    route.fulfill({ status: 500, body: 'Server error' })
  );

  const result = await page.evaluate(async () => {
    const [{ checkAuthAction }, { store }] = await Promise.all([
      import('/src/store/api-actions.ts'),
      import('/src/store/index.ts'),
    ]);

    const actionResult = await store.dispatch(checkAuthAction());

    return actionResult.meta.requestStatus;
  });

  expect(result).toBe('rejected');
});
