# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pages\main.spec.ts >> MainPage should display empty state when the selected city has no offers
- Location: tests\pages\main.spec.ts:169:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('We could not find any property available at the moment in this city')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('We could not find any property available at the moment in this city')

```

```yaml
- banner:
  - link "6 cities logo":
    - /url: /
    - img "6 cities logo"
  - navigation:
    - list:
      - listitem:
        - link "Sign in":
          - /url: /login
- main:
  - heading "Cities" [level=1]
  - list:
    - listitem:
      - button "Paris"
    - listitem:
      - button "Cologne"
    - listitem:
      - button "Brussels"
    - listitem:
      - button "Amsterdam"
    - listitem:
      - button "Hamburg"
    - listitem:
      - button "Dusseldorf"
  - text: No places to stay available
  - paragraph: We could not find any property available at the moment in Cologne
```

# Test source

```ts
  86  |       status: 200,
  87  |       contentType: 'application/json',
  88  |       body: JSON.stringify(offers),
  89  |     });
  90  |   });
  91  | 
  92  |   await page.route(
  93  |     'https://basemaps.cartocdn.com/**',
  94  |     (route) => route.abort()
  95  |   );
  96  | 
  97  |   await page.goto('/');
  98  | 
  99  |   await expect(page.locator('.cities__places-list')).toBeVisible();
  100 | };
  101 | 
  102 | test('MainPage should display offers for the active city', async ({ page }) => {
  103 |   await setupMainPage(page);
  104 | 
  105 |   await expect(page.locator('.places__found'))
  106 |     .toHaveText('2 places to stay in Paris');
  107 | 
  108 |   const cards = page.locator('.cities__card');
  109 | 
  110 |   await expect(cards).toHaveCount(2);
  111 | 
  112 |   await expect(
  113 |     cards.nth(0).locator('.place-card__name')
  114 |   ).toHaveText('Expensive apartment');
  115 | 
  116 |   await expect(
  117 |     cards.nth(1).locator('.place-card__name')
  118 |   ).toHaveText('Cozy studio');
  119 | 
  120 |   await expect(
  121 |     page.locator('.locations__list')
  122 |       .getByRole('button', { name: 'Paris' })
  123 |   ).toHaveClass(/tabs__item--active/);
  124 | });
  125 | 
  126 | test('MainPage should update offers when the city changes', async ({ page }) => {
  127 |   await setupMainPage(page);
  128 | 
  129 |   await page.locator('.locations__list')
  130 |     .getByRole('button', { name: 'Amsterdam' })
  131 |     .click();
  132 | 
  133 |   await expect(page.locator('.places__found'))
  134 |     .toHaveText('1 places to stay in Amsterdam');
  135 | 
  136 |   const cards = page.locator('.cities__card');
  137 | 
  138 |   await expect(cards).toHaveCount(1);
  139 | 
  140 |   await expect(
  141 |     cards.first().locator('.place-card__name')
  142 |   ).toHaveText('Amsterdam house');
  143 | 
  144 |   await expect(
  145 |     page.locator('.locations__list')
  146 |       .getByRole('button', { name: 'Amsterdam' })
  147 |   ).toHaveClass(/tabs__item--active/);
  148 | });
  149 | 
  150 | test('MainPage should sort offers by price from low to high', async ({ page }) => {
  151 |   await setupMainPage(page);
  152 | 
  153 |   await page.locator('.places__sorting-type').click();
  154 | 
  155 |   await page.getByText('Price: low to high', { exact: true }).click();
  156 | 
  157 |   const cardNames = page.locator(
  158 |     '.cities__card .place-card__name'
  159 |   );
  160 | 
  161 |   await expect(cardNames.nth(0)).toHaveText('Cozy studio');
  162 | 
  163 |   await expect(cardNames.nth(1)).toHaveText('Expensive apartment');
  164 | 
  165 |   await expect(page.locator('.places__sorting-type'))
  166 |     .toContainText('Price: low to high');
  167 | });
  168 | 
  169 | test('MainPage should display empty state when the selected city has no offers', async ({ page }) => {
  170 |   await setupMainPage(page);
  171 | 
  172 |   await page.locator('.locations__list')
  173 |     .getByRole('button', { name: 'Cologne' })
  174 |     .click();
  175 | 
  176 |   await expect(
  177 |     page.getByText('No places to stay available')
  178 |   ).toBeVisible();
  179 | 
  180 |   await expect(page.locator('.cities__card')).toHaveCount(0);
  181 | 
  182 |   await expect(
  183 |     page.getByText(
  184 |       'We could not find any property available at the moment in this city'
  185 |     )
> 186 |   ).toBeVisible();
      |     ^ Error: expect(locator).toBeVisible() failed
  187 | });
  188 | 
```