import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('should return initial state', async ({ page }) => {
  const state = await page.evaluate(async () => {
    const { reviewsReducer } = await import('/src/store/reviews-reducer.ts');

    return reviewsReducer(undefined, { type: 'UNKNOWN_ACTION' });
  });

  expect(state).toEqual({
    reviews: [],
    isReviewsDataLoading: false,
  });
});

test('should fill reviews', async ({ page }) => {
  const reviewsCount = await page.evaluate(async () => {
    const [{ reviewsReducer }, { fillReviews }] = await Promise.all([
      import('/src/store/reviews-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    const reviews = [
      {
        id: '1',
        user: {
          name: 'John',
          avatarUrl: '/avatar.jpg',
          isPro: true,
        },
        rating: 5,
        comment: 'Great place!',
        date: '2026-12-20',
      },
      {
        id: '2',
        user: {
          name: 'Jane',
          avatarUrl: '/avatar2.jpg',
          isPro: false,
        },
        rating: 4,
        comment: 'Nice apartment!',
        date: '2026-12-21',
      },
    ];

    return reviewsReducer(undefined, fillReviews(reviews)).reviews.length;
  });

  expect(reviewsCount).toBe(2);
});

test('should update reviews loading status', async ({ page }) => {
  const isLoading = await page.evaluate(async () => {
    const [{ reviewsReducer }, { setReviewsDataLoadingStatus }] = await Promise.all([
      import('/src/store/reviews-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return reviewsReducer(
      undefined,
      setReviewsDataLoadingStatus(true)
    ).isReviewsDataLoading;
  });

  expect(isLoading).toBe(true);
});

test('should add a new review', async ({ page }) => {
  const result = await page.evaluate(async () => {
    const [{ reviewsReducer }, { addReview }] = await Promise.all([
      import('/src/store/reviews-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    const review = {
      id: '1',
      user: {
        name: 'John',
        avatarUrl: '/avatar.jpg',
        isPro: true,
      },
      rating: 5,
      comment: 'Nice place!',
      date: '2026-12-20',
    };

    const state = reviewsReducer(undefined, addReview(review));

    return {
      count: state.reviews.length,
      comment: state.reviews[0].comment,
      rating: state.reviews[0].rating,
    };
  });

  expect(result).toEqual({
    count: 1,
    comment: 'Nice place!',
    rating: 5,
  });
});
