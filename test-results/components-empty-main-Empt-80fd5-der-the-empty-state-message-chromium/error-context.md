# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: components\empty-main.spec.ts >> EmptyMain should render the empty state message
- Location: tests\components\empty-main.spec.ts:3:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('.cities__no-places').locator('.cities__status-description')
Expected: "We could not find any property available at the moment in this city"
Received: "We could not find any property available at the moment in Paris"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('.cities__no-places').locator('.cities__status-description')
    13 × locator resolved to <p class="cities__status-description">We could not find any property available at the m…</p>
       - unexpected value "We could not find any property available at the moment in Paris"

```

```yaml
- paragraph: We could not find any property available at the moment in Paris
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('EmptyMain should render the empty state message', async ({ page }) => {
  4  |   await page.route('**/login', async (route) => {
  5  |     await route.fulfill({
  6  |       status: 401,
  7  |       contentType: 'application/json',
  8  |       body: JSON.stringify({}),
  9  |     });
  10 |   });
  11 | 
  12 |   await page.route('**/offers', async (route) => {
  13 |     await route.fulfill({
  14 |       status: 200,
  15 |       contentType: 'application/json',
  16 |       body: JSON.stringify([]),
  17 |     });
  18 |   });
  19 | 
  20 |   await page.goto('/');
  21 | 
  22 |   const emptyState = page.locator('.cities__no-places');
  23 | 
  24 |   await expect(emptyState).toBeVisible();
  25 |   await expect(emptyState.locator('.cities__status')).toHaveText(
  26 |     'No places to stay available'
  27 |   );
> 28 |   await expect(emptyState.locator('.cities__status-description')).toHaveText(
     |                                                                   ^ Error: expect(locator).toHaveText(expected) failed
  29 |     'We could not find any property available at the moment in this city'
  30 |   );
  31 | });
  32 | 
```