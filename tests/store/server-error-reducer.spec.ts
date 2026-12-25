import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('should return initial state', async ({ page }) => {
  const state = await page.evaluate(async () => {
    const { serverErrorReducer } = await import(
      '/src/store/server-error-reducer.ts'
    );

    return serverErrorReducer(undefined, { type: 'UNKNOWN_ACTION' });
  });

  expect(state).toEqual({
    isServerError: false,
  });
});

test('should set server error when a request fails with 5xx status', async ({ page }) => {
  const isServerError = await page.evaluate(async () => {
    const { serverErrorReducer } = await import(
      '/src/store/server-error-reducer.ts'
    );

    const state = serverErrorReducer(undefined, {
      type: 'offers/fetch/rejected',
      payload: 503,
      meta: {
        requestId: 'test-request',
        requestStatus: 'rejected',
      },
      error: {
        message: 'Rejected',
      },
    });

    return state.isServerError;
  });

  expect(isServerError).toBe(true);
});

test('should set server error when a network error occurs', async ({ page }) => {
  const isServerError = await page.evaluate(async () => {
    const { serverErrorReducer } = await import(
      '/src/store/server-error-reducer.ts'
    );

    const state = serverErrorReducer(undefined, {
      type: 'offers/fetch/rejected',
      meta: {
        requestId: 'test-request',
        requestStatus: 'rejected',
      },
      error: {
        message: 'Network Error',
      },
    });

    return state.isServerError;
  });

  expect(isServerError).toBe(true);
});

test('should ignore client errors', async ({ page }) => {
  const isServerError = await page.evaluate(async () => {
    const { serverErrorReducer } = await import(
      '/src/store/server-error-reducer.ts'
    );

    const state = serverErrorReducer(undefined, {
      type: 'offers/fetch/rejected',
      payload: 404,
      meta: {
        requestId: 'test-request',
        requestStatus: 'rejected',
      },
      error: {
        message: 'Request failed with status code 404',
      },
    });

    return state.isServerError;
  });

  expect(isServerError).toBe(false);
});

test('should clear server error', async ({ page }) => {
  const isServerError = await page.evaluate(async () => {
    const { serverErrorReducer, clearServerError } = await import(
      '/src/store/server-error-reducer.ts'
    );

    const errorState = serverErrorReducer(undefined, {
      type: 'offers/fetch/rejected',
      meta: {
        requestId: 'test-request',
        requestStatus: 'rejected',
      },
      error: {
        message: 'Network Error',
      },
    });

    return serverErrorReducer(errorState, clearServerError()).isServerError;
  });

  expect(isServerError).toBe(false);
});
