import { test, expect, Page } from '@playwright/test';

const API_URL = 'https://14.design.htmlacademy.pro/six-cities';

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

const nearbyOffer = {
  ...offer,
  id: 'nearby-1',
  title: 'Cozy apartment nearby',
  isPremium: false,
  previewImage: 'img/nearby.jpg',
};

const review = {
  id: 'review-1',
  user: {
    name: 'Alice',
    avatarUrl: 'img/alice.jpg',
    isPro: false,
  },
  rating: 5,
  comment: 'Wonderful apartment in a beautiful location!',
  date: '2026-12-20T12:00:00.000Z',
};

const mockOfferPage = async (
  page: Page,
  authorized = true
) => {
  await page.route(`${API_URL}/login`, async (route) => {
    if (authorized) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          email: 'test@example.com',
          token: 'test-token',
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

  await page.route(`${API_URL}/offers`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([offer]),
    });
  });

  await page.route(`${API_URL}/favorite`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.route(`${API_URL}/offers/offer-1`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(offer),
    });
  });

  await page.route(`${API_URL}/offers/offer-1/nearby`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([nearbyOffer]),
    });
  });

  await page.route(`${API_URL}/comments/offer-1`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([review]),
    });
  });

  await page.goto('/offer/offer-1');
};

test('OfferPage should display offer details, reviews and nearby offers', async ({ page }) => {
  await mockOfferPage(page);

  await expect(page.locator('.offer__name')).toHaveText(offer.title);

  await expect(page.locator('.offer__price-value')).toContainText('120');

  await expect(page.locator('.reviews__item')).toHaveCount(1);

  await expect(
    page.locator('.reviews__user-name')
  ).toHaveText('Alice');

  await expect(
    page.locator('.reviews__text')
  ).toContainText(review.comment);

  await expect(
    page.locator('.near-places__card')
  ).toHaveCount(1);

  await expect(
    page.locator('.near-places__card').getByText(nearbyOffer.title)
  ).toBeVisible();
});

test('OfferPage should display review form only for authorized user', async ({ page }) => {
  await mockOfferPage(page, true);

  const form = page.locator('.reviews__form');

  await expect(form).toBeVisible();

  await expect(
    form.locator('input[type="radio"]')
  ).toHaveCount(5);

  await expect(form.locator('textarea')).toBeVisible();

  await expect(form.locator('textarea')).toHaveValue('');

  await expect(
    form.getByRole('button', { name: 'Submit' })
  ).toBeDisabled();
});

test('OfferPage should redirect to 404 when offer is not found', async ({ page }) => {
  await page.route(`${API_URL}/login`, async (route) => {
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({}),
    });
  });

  await page.route(`${API_URL}/offers`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.route(`${API_URL}/offers/offer-404`, async (route) => {
    await route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({}),
    });
  });

  await page.route(`${API_URL}/offers/offer-404/nearby`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.route(`${API_URL}/comments/offer-404`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });

  await page.goto('/offer/offer-404');

  await expect(page).toHaveURL(/\/404$/);

  await expect(
    page.getByRole('heading', { name: '404 Not Found' })
  ).toBeVisible();
});

test('OfferPage should redirect unauthorized user to login when bookmark is clicked', async ({ page }) => {
  await mockOfferPage(page, false);

  await page.locator('.offer__bookmark-button').click();

  await expect(page).toHaveURL(/\/login$/);
});

test('OfferPage should toggle bookmark state for authorized user', async ({ page }) => {
  await mockOfferPage(page, true);

  await page.route(`${API_URL}/favorite/offer-1/1`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ...offer, isFavorite: true }),
    });
  });

  await page.route(`${API_URL}/favorite`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ ...offer, isFavorite: true }]),
    });
  });

  const bookmarkButton = page.locator('.offer__bookmark-button');
  await bookmarkButton.click();

  await expect(bookmarkButton).toHaveClass(/offer__bookmark-button--active/);
});
