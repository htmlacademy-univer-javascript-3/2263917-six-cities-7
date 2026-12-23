import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('useAppDispatch and useAppSelector should work with Redux Provider', async ({ page }) => {
  await page.evaluate(async () => {
    const { mountHooksTestApp } = await import(
      '/tests/fixtures/hooks-test-app.tsx'
    );

    const container = document.createElement('div');
    container.id = 'hooks-test-root';
    document.body.append(container);

    mountHooksTestApp(container);
  });

  const state = page.getByTestId('selected-state');

  await expect(state).toContainText('Paris');

  await page.getByRole('button', { name: 'Change city' }).click();

  await expect(state).toContainText('Amsterdam');
});
