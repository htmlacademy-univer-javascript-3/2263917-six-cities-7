# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: store\api-actions.spec.ts >> Async actions >> toggleFavoriteAction updates favorite status
- Location: tests\store\api-actions.spec.ts:264:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - heading "Server is temporarily unavailable" [level=1] [ref=e4]
  - paragraph [ref=e5]: Something went wrong. Please try again later.
  - button "Попробовать снова" [ref=e6]
```

# Test source

```ts
  191 |         contentType: 'application/json',
  192 |         body: JSON.stringify([review]),
  193 |       });
  194 |     });
  195 | 
  196 |     await page.goto('/');
  197 | 
  198 |     const result = await page.evaluate(async () => {
  199 |       const [{ fetchReviewsAction }, { store }] = await Promise.all([
  200 |         import('/src/store/api-actions.ts'),
  201 |         import('/src/store/index.ts'),
  202 |       ]);
  203 | 
  204 |       await store.dispatch(fetchReviewsAction('offer-1'));
  205 | 
  206 |       return {
  207 |         reviews: store.getState().reviews.reviews,
  208 |         isLoading: store.getState().reviews.isReviewsDataLoading,
  209 |       };
  210 |     });
  211 | 
  212 |     expect(result.reviews).toHaveLength(1);
  213 |     expect(result.reviews[0].id).toBe('review-1');
  214 |     expect(result.reviews[0].comment).toBe('Wonderful apartment!');
  215 |     expect(result.isLoading).toBe(false);
  216 |   });
  217 | 
  218 |   test('postReviewAction sends and adds a review', async ({ page }) => {
  219 |     let requestBody: unknown;
  220 | 
  221 |     await page.route('**/comments/offer-1', async (route) => {
  222 |       requestBody = route.request().postDataJSON();
  223 | 
  224 |       await route.fulfill({
  225 |         status: 200,
  226 |         contentType: 'application/json',
  227 |         body: JSON.stringify(review),
  228 |       });
  229 |     });
  230 | 
  231 |     await page.goto('/');
  232 | 
  233 |     const result = await page.evaluate(async () => {
  234 |       const [{ postReviewAction }, { store }] = await Promise.all([
  235 |         import('/src/store/api-actions.ts'),
  236 |         import('/src/store/index.ts'),
  237 |       ]);
  238 | 
  239 |       const actionResult = await store.dispatch(
  240 |         postReviewAction({
  241 |           offerId: 'offer-1',
  242 |           reviewData: {
  243 |             comment: 'Wonderful apartment!',
  244 |             rating: 5,
  245 |           },
  246 |         })
  247 |       );
  248 | 
  249 |       return {
  250 |         reviews: store.getState().reviews.reviews,
  251 |         returnedData: actionResult.payload,
  252 |       };
  253 |     });
  254 | 
  255 |     expect(requestBody).toEqual({
  256 |       comment: 'Wonderful apartment!',
  257 |       rating: 5,
  258 |     });
  259 |     expect(result.reviews).toHaveLength(1);
  260 |     expect(result.reviews[0].id).toBe('review-1');
  261 |     expect(result.returnedData).toEqual(review);
  262 |   });
  263 | 
  264 |   test('toggleFavoriteAction updates favorite status', async ({ page }) => {
  265 |     await page.route('**/favorite/offer-1/1', async (route) => {
  266 |       await route.fulfill({
  267 |         status: 200,
  268 |         contentType: 'application/json',
  269 |         body: JSON.stringify({
  270 |           ...offer,
  271 |           isFavorite: true,
  272 |         }),
  273 |       });
  274 |     });
  275 | 
  276 |     await page.route('**/favorite', async (route) => {
  277 |       await route.fulfill({
  278 |         status: 200,
  279 |         contentType: 'application/json',
  280 |         body: JSON.stringify([
  281 |           {
  282 |             ...offer,
  283 |             isFavorite: true,
  284 |           },
  285 |         ]),
  286 |       });
  287 |     });
  288 | 
  289 |     await page.goto('/');
  290 | 
> 291 |     const favoriteReload = page.waitForResponse((response) =>
      |                                 ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  292 |       response.url().endsWith('/favorite') &&
  293 |       response.request().method() === 'GET'
  294 |     );
  295 | 
  296 |     const result = await page.evaluate(async (offerData) => {
  297 |     const [
  298 |         { toggleFavoriteAction },
  299 |         { store },
  300 |         { fillOffers },
  301 |     ] = await Promise.all([
  302 |         import('/src/store/api-actions.ts'),
  303 |         import('/src/store/index.ts'),
  304 |         import('/src/store/action.ts'),
  305 |     ]);
  306 | 
  307 |     store.dispatch(fillOffers([offerData]));
  308 | 
  309 |     await store.dispatch(
  310 |         toggleFavoriteAction({
  311 |         offerId: 'offer-1',
  312 |         status: 1,
  313 |         })
  314 |     );
  315 | 
  316 |     return store.getState().offers.offers;
  317 |     }, offer);
  318 | 
  319 |     await favoriteReload;
  320 | 
  321 |     const favoriteOffers = await page.evaluate(async () => {
  322 |       const { store } = await import('/src/store/index.ts');
  323 | 
  324 |       return store.getState().offers.favoriteOffers;
  325 |     });
  326 | 
  327 |     expect(result[0].isFavorite).toBe(true);
  328 |     expect(favoriteOffers).toHaveLength(1);
  329 |     expect(favoriteOffers[0].isFavorite).toBe(true);
  330 |   });
  331 | 
  332 |   test('checkAuthAction sets authorized user data', async ({ page }) => {
  333 |     await page.route('**/login', async (route) => {
  334 |       await route.fulfill({
  335 |         status: 200,
  336 |         contentType: 'application/json',
  337 |         body: JSON.stringify({
  338 |           email: 'test@example.com',
  339 |           token: 'test-token',
  340 |         }),
  341 |       });
  342 |     });
  343 | 
  344 |     await page.route('**/favorite', async (route) => {
  345 |       await route.fulfill({
  346 |         status: 200,
  347 |         contentType: 'application/json',
  348 |         body: JSON.stringify([]),
  349 |       });
  350 |     });
  351 | 
  352 |     await page.goto('/');
  353 | 
  354 |     const result = await page.evaluate(async () => {
  355 |       const [{ checkAuthAction }, { store }] = await Promise.all([
  356 |         import('/src/store/api-actions.ts'),
  357 |         import('/src/store/index.ts'),
  358 |       ]);
  359 | 
  360 |       await store.dispatch(checkAuthAction());
  361 | 
  362 |       return store.getState().user;
  363 |     });
  364 | 
  365 |     expect(result.authorizationStatus).toBe('AUTH');
  366 |     expect(result.userEmail).toBe('test@example.com');
  367 |   });
  368 | 
  369 |   test('checkAuthAction handles 401 response', async ({ page }) => {
  370 |     await page.route('**/login', async (route) => {
  371 |       await route.fulfill({
  372 |         status: 401,
  373 |         contentType: 'application/json',
  374 |         body: JSON.stringify({ message: 'Unauthorized' }),
  375 |       });
  376 |     });
  377 | 
  378 |     await page.goto('/');
  379 | 
  380 |     const result = await page.evaluate(async () => {
  381 |       const [{ checkAuthAction }, { store }] = await Promise.all([
  382 |         import('/src/store/api-actions.ts'),
  383 |         import('/src/store/index.ts'),
  384 |       ]);
  385 | 
  386 |       await store.dispatch(checkAuthAction());
  387 | 
  388 |       return store.getState().user;
  389 |     });
  390 | 
  391 |     expect(result.authorizationStatus).toBe('NO_AUTH');
```