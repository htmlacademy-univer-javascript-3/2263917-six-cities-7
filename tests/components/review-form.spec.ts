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
  description: 'A beautiful apartment in Paris.',
  bedrooms: 2,
  goods: ['Wi-Fi', 'Kitchen'],
  host: {
    name: 'Host',
    avatarUrl: 'img/host.jpg',
    isPro: true,
  },
  images: ['img/room.jpg'],
  maxAdults: 4,
};

const review = {
  id: 'review-1',
  date: '2026-12-20T12:00:00.000Z',
  user: {
    name: 'Test User',
    avatarUrl: 'img/avatar.jpg',
    isPro: false,
  },
  comment: 'This is a wonderful apartment with a beautiful view.',
  rating: 5,
};

const mockOfferPage = async (page: import('@playwright/test').Page) => {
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

  await page.route('**/offers', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([offer]),
    });
  });

  await page.route('**/offers/offer-1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offer),
    });
  });

  await page.route('**/offers/offer-1/nearby', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.route('**/comments/offer-1', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.goto('/offer/offer-1');
};

test.beforeEach(async ({ page }) => {
  await mockOfferPage(page);
});

test('ReviewForm should render its initial state', async ({ page }) => {
  const form = page.locator('.reviews__form');

  await expect(form).toBeVisible();

  await expect(form.locator('input[type="radio"]')).toHaveCount(5);

  await expect(form.locator('textarea')).toBeVisible();
  await expect(form.locator('textarea')).toHaveValue('');

  await expect(
    form.getByRole('button', { name: 'Submit' })
  ).toBeDisabled();

  await expect(form.locator('.reviews__label')).toHaveText('Your comment');
});

test('ReviewForm should enable submit only after selecting a rating and entering a valid comment', async ({ page }) => {
  const form = page.locator('.reviews__form');
  const textarea = form.locator('textarea');
  const submitButton = form.getByRole('button', { name: 'Submit' });

  await textarea.fill('A'.repeat(50));

  await expect(submitButton).toBeDisabled();

  await form.locator('label[for="5-stars"]').click();

  await expect(
    form.locator('input[type="radio"][id="5-stars"]')
  ).toBeChecked();
  await expect(submitButton).toBeEnabled();
});

test('ReviewForm should not allow submitting a comment shorter than 50 characters', async ({ page }) => {
  const form = page.locator('.reviews__form');

  await form.locator('label[for="5-stars"]').click();
  await form.locator('textarea').fill('A'.repeat(49));

  await expect(
    form.getByRole('button', { name: 'Submit' })
  ).toBeDisabled();
});

test('ReviewForm should allow submitting a comment with exactly 50 characters', async ({ page }) => {
  const form = page.locator('.reviews__form');

  await form.locator('label[for="5-stars"]').click();
  await form.locator('textarea').fill('A'.repeat(50));

  await expect(
    form.getByRole('button', { name: 'Submit' })
  ).toBeEnabled();
});

test('ReviewForm should allow submitting a comment with exactly 300 characters', async ({ page }) => {
  const form = page.locator('.reviews__form');

  await form.locator('label[for="5-stars"]').click();
  await form.locator('textarea').fill('A'.repeat(300));

  await expect(
    form.getByRole('button', { name: 'Submit' })
  ).toBeEnabled();
});

test('ReviewForm should not allow submitting a comment longer than 300 characters', async ({ page }) => {
  const form = page.locator('.reviews__form');

  await form.locator('label[for="5-stars"]').click();
  await form.locator('textarea').fill('A'.repeat(301));

  await expect(
    form.getByRole('button', { name: 'Submit' })
  ).toBeDisabled();
});

test('ReviewForm should submit a valid review and reset the form', async ({ page }) => {
  let submittedData: { rating: number; comment: string } | null = null;

  await page.route('**/comments/offer-1', async (route) => {
    if (route.request().method() === 'POST') {
      submittedData = route.request().postDataJSON();

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(review),
      });

      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.reload();

  const form = page.locator('.reviews__form');
  const comment = 'A'.repeat(50);

  await form.locator('label[for="5-stars"]').click();
  await form.locator('textarea').fill(comment);

  await form.getByRole('button', { name: 'Submit' }).click();

  await expect.poll(() => submittedData).toEqual({
    rating: 5,
    comment,
  });

  await expect(form.locator('textarea')).toHaveValue('');
  await expect(form.locator('input[type="radio"]:checked')).toHaveCount(0);

  await expect(
    form.getByRole('button', { name: 'Submit' })
  ).toBeDisabled();
});
