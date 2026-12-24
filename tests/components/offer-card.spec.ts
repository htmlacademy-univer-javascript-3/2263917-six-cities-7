import { test, expect } from '@playwright/test';

const offer = {
  id: 'offer-card-1',
  title: 'Beautiful apartment',
  type: 'apartment',
  price: 150,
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
  previewImage: 'img/beautiful-apartment.jpg',
};

test('OfferCard should render offer information', async ({ page }) => {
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
      body: JSON.stringify([offer]),
    });
  });

  await page.goto('/');

  const card = page.locator('.cities__card');

  await expect(card).toBeVisible();
  await expect(card.locator('.place-card__name')).toHaveText(
    'Beautiful apartment'
  );
  await expect(card.locator('.place-card__price-value')).toHaveText('€150');
  await expect(card.locator('.place-card__type')).toHaveText('apartment');

  await expect(card.locator('.place-card__mark')).toContainText('Premium');

  await expect(card.getByRole('img', { name: 'Place image' }))
    .toHaveAttribute('src', 'img/beautiful-apartment.jpg');

  await expect(card.locator('.place-card__stars span').first())
    .toHaveAttribute('style', 'width: 100%;');
});

const mountOfferCard = async (
  page: import('@playwright/test').Page
) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForLoadState('domcontentloaded');

  await page.evaluate(async (offerData) => {
    const { mountOfferCardTestApp } = await import(
      '/tests/fixtures/offer-card-test-app.tsx'
    );

    const container = document.createElement('div');
    container.id = 'offer-card-test-root';
    document.body.append(container);

    mountOfferCardTestApp(container, offerData);
  }, offer);
};

test('OfferCard should activate when mouse enters the card', async ({ page }) => {
  await mountOfferCard(page);

  const root = page.locator('#offer-card-test-root');
  const card = root.locator('.place-card');

  await card.hover();

  await expect(root.getByTestId('active-offer')).toHaveText('offer-card-1');
  await expect(card).toHaveClass(/place-card--active/);
});

test('OfferCard should deactivate when mouse leaves the card', async ({ page }) => {
  await mountOfferCard(page);

  const root = page.locator('#offer-card-test-root');
  const card = root.locator('.place-card');

  await card.hover();

  await expect(root.getByTestId('active-offer')).toHaveText('offer-card-1');

  await page.mouse.move(10, 10);

  await expect(root.getByTestId('active-offer')).toHaveText('none');
  await expect(card).not.toHaveClass(/place-card--active/);
});
