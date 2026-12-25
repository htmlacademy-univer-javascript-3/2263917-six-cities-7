# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: components\offer-card-bookmark.spec.ts >> OfferCard should remove offer from favorites for authorized user
- Location: tests\components\offer-card-bookmark.spec.ts:122:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'In bookmarks' })

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e6]:
      - link "6 cities logo" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "6 cities logo" [ref=e9]
      - navigation [ref=e10]:
        - list [ref=e11]:
          - listitem [ref=e12]:
            - link "test@example.com 0" [ref=e13] [cursor=pointer]:
              - /url: /favorites
              - generic [ref=e15]:
                - text: test@example.com
                - generic [ref=e16]: "0"
          - listitem [ref=e17]:
            - button "Sign out" [ref=e18]:
              - generic [ref=e19]: Sign out
  - main [ref=e20]:
    - heading "Cities" [level=1] [ref=e21]
    - list [ref=e24]:
      - listitem [ref=e25]:
        - button "Paris" [ref=e26]:
          - generic [ref=e27]: Paris
      - listitem [ref=e28]:
        - button "Cologne" [ref=e29]:
          - generic [ref=e30]: Cologne
      - listitem [ref=e31]:
        - button "Brussels" [ref=e32]:
          - generic [ref=e33]: Brussels
      - listitem [ref=e34]:
        - button "Amsterdam" [ref=e35]:
          - generic [ref=e36]: Amsterdam
      - listitem [ref=e37]:
        - button "Hamburg" [ref=e38]:
          - generic [ref=e39]: Hamburg
      - listitem [ref=e40]:
        - button "Dusseldorf" [ref=e41]:
          - generic [ref=e42]: Dusseldorf
    - generic [ref=e44]:
      - generic [ref=e45]:
        - heading "Places" [level=2] [ref=e46]
        - generic [ref=e47]: 1 place to stay in Paris
        - generic [ref=e48]:
          - text: Sort by
          - generic [ref=e49] [cursor=pointer]:
            - text: Popular
            - img [ref=e50]
        - article [ref=e53]:
          - generic [ref=e55]: Premium
          - img "Place image" [ref=e57]
          - generic [ref=e58]:
            - generic [ref=e59]:
              - generic [ref=e60]:
                - generic [ref=e61]: €150
                - text: / night
              - button "To bookmarks" [ref=e62] [cursor=pointer]:
                - img [ref=e63]
                - generic [ref=e65]: To bookmarks
            - generic [ref=e67]:
              - generic: Rating
            - heading "Beautiful apartment" [level=2] [ref=e69]:
              - link "Beautiful apartment" [ref=e70] [cursor=pointer]:
                - /url: /offer/offer-card-1
            - paragraph [ref=e71]: apartment
      - generic [ref=e73]:
        - img [ref=e74] [cursor=pointer]
        - generic:
          - generic [ref=e75]:
            - button "Zoom in" [ref=e76] [cursor=pointer]: +
            - button "Zoom out" [ref=e77] [cursor=pointer]: −
          - generic [ref=e78]:
            - link "Leaflet" [ref=e79] [cursor=pointer]:
              - /url: https://leafletjs.com
            - text: "| ©"
            - link "OpenStreetMap" [ref=e80] [cursor=pointer]:
              - /url: https://www.openstreetmap.org/copyright
            - text: contributors ©
            - link "CARTO" [ref=e81] [cursor=pointer]:
              - /url: https://carto.com/attributions
```

# Test source

```ts
  62  | 
  63  |   const bookmarkButton = page.getByRole('button', {
  64  |     name: 'To bookmarks',
  65  |   });
  66  | 
  67  |   await expect(bookmarkButton).toBeVisible();
  68  |   await bookmarkButton.click();
  69  | 
  70  |   await expect(page).toHaveURL(/\/login$/);
  71  | });
  72  | 
  73  | test('OfferCard should add offer to favorites for authorized user', async ({ page }) => {
  74  |   await mockAuthorizedUser(page);
  75  | 
  76  |   await page.route('**/offers', async (route) => {
  77  |     await route.fulfill({
  78  |       status: 200,
  79  |       contentType: 'application/json',
  80  |       body: JSON.stringify([offer]),
  81  |     });
  82  |   });
  83  | 
  84  |   const favoriteOffer = {
  85  |     ...offer,
  86  |     isFavorite: true,
  87  |   };
  88  | 
  89  |   let favoriteOffers: typeof favoriteOffer[] = [];
  90  | 
  91  |   await page.route('**/favorite/offer-card-1/1', async (route) => {
  92  |     favoriteOffers = [favoriteOffer];
  93  | 
  94  |     await route.fulfill({
  95  |       status: 200,
  96  |       contentType: 'application/json',
  97  |       body: JSON.stringify(favoriteOffer),
  98  |     });
  99  |   });
  100 | 
  101 |   await page.route('**/favorite', async (route) => {
  102 |     await route.fulfill({
  103 |       status: 200,
  104 |       contentType: 'application/json',
  105 |       body: JSON.stringify(favoriteOffers),
  106 |     });
  107 |   });
  108 | 
  109 |   await page.goto('/');
  110 | 
  111 |   await page.getByRole('button', {
  112 |     name: 'To bookmarks',
  113 |   }).click();
  114 | 
  115 |   await expect(page).toHaveURL(/\/$/);
  116 | 
  117 |   await expect(
  118 |     page.getByRole('button', { name: 'In bookmarks' })
  119 |   ).toBeVisible();
  120 | });
  121 | 
  122 | test('OfferCard should remove offer from favorites for authorized user', async ({ page }) => {
  123 |   await mockAuthorizedUser(page);
  124 | 
  125 |   const favoriteOffer = {
  126 |     ...offer,
  127 |     isFavorite: true,
  128 |   };
  129 | 
  130 |   let favoriteOffers = [favoriteOffer];
  131 | 
  132 |   await page.route('**/offers', async (route) => {
  133 |     await route.fulfill({
  134 |       status: 200,
  135 |       contentType: 'application/json',
  136 |       body: JSON.stringify([favoriteOffer]),
  137 |     });
  138 |   });
  139 | 
  140 |   await page.route('**/favorite/offer-card-1/0', async (route) => {
  141 |     favoriteOffers = [];
  142 | 
  143 |     await route.fulfill({
  144 |       status: 200,
  145 |       contentType: 'application/json',
  146 |       body: JSON.stringify(offer),
  147 |     });
  148 |   });
  149 | 
  150 |   await page.route('**/favorite', async (route) => {
  151 |     await route.fulfill({
  152 |       status: 200,
  153 |       contentType: 'application/json',
  154 |       body: JSON.stringify(favoriteOffers),
  155 |     });
  156 |   });
  157 | 
  158 |   await page.goto('/');
  159 | 
  160 |   await page.getByRole('button', {
  161 |     name: 'In bookmarks',
> 162 |   }).click();
      |      ^ Error: locator.click: Test timeout of 30000ms exceeded.
  163 | 
  164 |   await expect(
  165 |     page.getByRole('button', { name: 'To bookmarks' })
  166 |   ).toBeVisible();
  167 | });
  168 | 
```