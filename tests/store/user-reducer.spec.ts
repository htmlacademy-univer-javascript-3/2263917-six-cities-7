import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('should return initial state', async ({ page }) => {
  const state = await page.evaluate(async () => {
    const { userReducer } = await import('/src/store/user-reducer.ts');

    return userReducer(undefined, { type: 'UNKNOWN_ACTION' });
  });

  expect(state).toEqual({
    authorizationStatus: 'UNKNOWN',
    userEmail: null,
  });
});

test('should update authorization status', async ({ page }) => {
  const status = await page.evaluate(async () => {
    const [{ userReducer }, { setAuthorizationStatus }] = await Promise.all([
      import('/src/store/user-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return userReducer(
      undefined,
      setAuthorizationStatus('AUTH')
    ).authorizationStatus;
  });

  expect(status).toBe('AUTH');
});

test('should set user email', async ({ page }) => {
  const email = await page.evaluate(async () => {
    const [{ userReducer }, { setUserEmail }] = await Promise.all([
      import('/src/store/user-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return userReducer(
      undefined,
      setUserEmail('user@example.com')
    ).userEmail;
  });

  expect(email).toBe('user@example.com');
});

test('should reset user email', async ({ page }) => {
  const email = await page.evaluate(async () => {
    const [{ userReducer }, { setUserEmail }] = await Promise.all([
      import('/src/store/user-reducer.ts'),
      import('/src/store/action.ts'),
    ]);

    return userReducer(
      undefined,
      setUserEmail(null)
    ).userEmail;
  });

  expect(email).toBeNull();
});
