import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');

  await page.evaluate(async () => {
    const { mountSortOptionsTestApp } = await import(
      '/tests/fixtures/sort-options-test-app.tsx'
    );

    const container = document.createElement('div');
    container.id = 'sort-options-test-root';
    document.body.append(container);

    mountSortOptionsTestApp(container);
  });
});

test('SortOptions should open dropdown when clicked', async ({ page }) => {
  const root = page.locator('#sort-options-test-root');
  const sortType = root.locator('.places__sorting-type');
  const options = root.locator('.places__options');

  await sortType.click();

  await expect(options).toHaveClass(/places__options--opened/);
});

test('SortOptions should change sorting type when option is selected', async ({ page }) => {
  const root = page.locator('#sort-options-test-root');

  await root.locator('.places__sorting-type').click();

  await root.getByText('Price: low to high', { exact: true }).click();

  await expect(root.getByTestId('selected-sort'))
    .toHaveText('Price: low to high');

  await expect(root.locator('.places__options'))
    .not.toHaveClass(/places__options--opened/);
});

test('SortOptions should close dropdown when clicked outside', async ({ page }) => {
  const root = page.locator('#sort-options-test-root');
  const options = root.locator('.places__options');

  await root.locator('.places__sorting-type').click();

  await expect(options).toHaveClass(/places__options--opened/);

  await page.locator('body').click({
    position: { x: 10, y: 10 },
  });

  await expect(options).not.toHaveClass(/places__options--opened/);
});
