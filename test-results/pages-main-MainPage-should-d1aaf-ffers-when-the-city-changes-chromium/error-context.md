# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pages\main.spec.ts >> MainPage should update offers when the city changes
- Location: tests\pages\main.spec.ts:126:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('.places__found')
Expected: "1 places to stay in Amsterdam"
Received: "1 place to stay in Amsterdam"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('.places__found')
    14 × locator resolved to <b class="places__found">…</b>
       - unexpected value "1 place to stay in Amsterdam"

```

```yaml
- text: 1 place to stay in Amsterdam
```

# Test source

```ts
  34  |       location: {
  35  |         latitude: 48.8566,
  36  |         longitude: 2.3522,
  37  |         zoom: 13,
  38  |       },
  39  |     },
  40  |     location: {
  41  |       latitude: 48.8600,
  42  |       longitude: 2.3500,
  43  |       zoom: 16,
  44  |     },
  45  |     isFavorite: false,
  46  |     isPremium: false,
  47  |     rating: 4.0,
  48  |     previewImage: 'img/studio.jpg',
  49  |   },
  50  |   {
  51  |     id: 'amsterdam-house',
  52  |     title: 'Amsterdam house',
  53  |     type: 'house',
  54  |     price: 120,
  55  |     city: {
  56  |       name: 'Amsterdam',
  57  |       location: {
  58  |         latitude: 52.374,
  59  |         longitude: 4.88969,
  60  |         zoom: 13,
  61  |       },
  62  |     },
  63  |     location: {
  64  |       latitude: 52.375,
  65  |       longitude: 4.890,
  66  |       zoom: 16,
  67  |     },
  68  |     isFavorite: false,
  69  |     isPremium: false,
  70  |     rating: 5.0,
  71  |     previewImage: 'img/house.jpg',
  72  |   },
  73  | ];
  74  | 
  75  | const setupMainPage = async (page: Page) => {
  76  |   await page.route('**/login', async (route) => {
  77  |     await route.fulfill({
  78  |       status: 401,
  79  |       contentType: 'application/json',
  80  |       body: JSON.stringify({}),
  81  |     });
  82  |   });
  83  | 
  84  |   await page.route('**/offers', async (route) => {
  85  |     await route.fulfill({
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
> 134 |     .toHaveText('1 places to stay in Amsterdam');
      |      ^ Error: expect(locator).toHaveText(expected) failed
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
  186 |   ).toBeVisible();
  187 | });
  188 | 
```