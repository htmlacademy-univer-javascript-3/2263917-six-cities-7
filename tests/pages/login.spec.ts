import { test, expect } from '@playwright/test';

const API_URL = 'https://14.design.htmlacademy.pro/six-cities';

const mockLoginPage = async (
  page: import('@playwright/test').Page,
  loginResponse: {
    status: number;
    body: Record<string, unknown>;
  } = {
    status: 401,
    body: { message: 'Unauthorized' },
  }
) => {
  await page.route(`${API_URL}/login`, async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: loginResponse.status,
        contentType: 'application/json',
        body: JSON.stringify(loginResponse.body),
      });
      return;
    }

    await route.continue();
  });

  await page.route(`${API_URL}/offers`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.route(`${API_URL}/favorite`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });
};

test('LoginPage should require email and password', async ({ page }) => {
  await mockLoginPage(page);

  await page.goto('/login');

  const emailInput = page.getByPlaceholder('Email');
  const passwordInput = page.getByPlaceholder('Password');
  const submitButton = page.getByRole('button', { name: 'Sign in' });

  await expect(emailInput).toBeVisible();
  await expect(passwordInput).toBeVisible();

  await expect(emailInput).toHaveAttribute('required', '');
  await expect(passwordInput).toHaveAttribute('required', '');

  await submitButton.click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(emailInput).toBeEmpty();
  await expect(passwordInput).toBeEmpty();
});

test('LoginPage should submit credentials and redirect after successful login', async ({ page }) => {
  await mockLoginPage(page);

  let submittedData: unknown;

  await page.route(`${API_URL}/login`, async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Unauthorized' }),
      });
      return;
    }

    submittedData = route.request().postDataJSON();

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        email: 'test@example.com',
        token: 'test-token',
      }),
    });
  });

  await page.goto('/login');

  await page.getByPlaceholder('Email').fill('test@example.com');
  await page.getByPlaceholder('Password').fill('password123');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page).toHaveURL('/');

  expect(submittedData).toEqual({
    email: 'test@example.com',
    password: 'password123',
  });
});

test('LoginPage should stay on login page when authentication fails', async ({ page }) => {
  await mockLoginPage(page);

  await page.route(`${API_URL}/login`, async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Unauthorized' }),
      });
      return;
    }

    await route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({
        error: 'Invalid credentials',
      }),
    });
  });

  await page.goto('/login');

  await page.getByPlaceholder('Email').fill('wrong@example.com');
  await page.getByPlaceholder('Password').fill('wrong-password');

  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.locator('.login__form')).toBeVisible();
  await expect(page.getByPlaceholder('Email')).toHaveValue('wrong@example.com');
});

test('LoginPage should navigate to main page when random city link is clicked', async ({ page }) => {
  await mockLoginPage(page);

  await page.goto('/login');

  const cityLink = page.locator('.locations--login .locations__item-link');
  const cityName = (await cityLink.textContent())?.trim() ?? '';

  await cityLink.click();

  await expect(page).toHaveURL('/');
  await expect(
    page.locator('.locations__list').getByRole('button', { name: cityName })
  ).toHaveClass(/tabs__item--active/);
});
