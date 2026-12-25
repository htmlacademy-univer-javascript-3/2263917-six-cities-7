# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: store\api-actions.spec.ts >> Async actions >> loginAction saves token, sets auth state and loads favorites
- Location: tests\store\api-actions.spec.ts:426:5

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
  392 |     expect(result.userEmail).toBe(null);
  393 |   });
  394 | 
  395 |   test('fetchOfferAction returns 404 when offer is not found', async ({ page }) => {
  396 |     await page.route('**/offers/offer-1', async (route) => {
  397 |         await route.fulfill({
  398 |         status: 404,
  399 |         contentType: 'application/json',
  400 |         body: JSON.stringify({ message: 'Not Found' }),
  401 |         });
  402 |     });
  403 | 
  404 |     await page.goto('/');
  405 | 
  406 |     const result = await page.evaluate(async () => {
  407 |         const [{ fetchOfferAction }, { store }] = await Promise.all([
  408 |         import('/src/store/api-actions.ts'),
  409 |         import('/src/store/index.ts'),
  410 |         ]);
  411 | 
  412 |         const actionResult = await store.dispatch(fetchOfferAction('offer-1'));
  413 | 
  414 |         return {
  415 |         isRejected: fetchOfferAction.rejected.match(actionResult),
  416 |         payload: actionResult.payload,
  417 |         isLoading: store.getState().offers.isOfferDataLoading,
  418 |         };
  419 |     });
  420 | 
  421 |     expect(result.isRejected).toBe(true);
  422 |     expect(result.payload).toBe(404);
  423 |     expect(result.isLoading).toBe(false);
  424 |     });
  425 | 
  426 |     test('loginAction saves token, sets auth state and loads favorites', async ({ page }) => {
  427 |       await page.route('**/login', async (route) => {
  428 |         if (route.request().method() === 'POST') {
  429 |           await route.fulfill({
  430 |             status: 200,
  431 |             contentType: 'application/json',
  432 |             body: JSON.stringify({
  433 |               email: 'user@example.com',
  434 |               token: 'secret-token',
  435 |             }),
  436 |           });
  437 |           return;
  438 |         }
  439 | 
  440 |         await route.fulfill({
  441 |           status: 401,
  442 |           contentType: 'application/json',
  443 |           body: JSON.stringify({}),
  444 |         });
  445 |       });
  446 | 
  447 |       await page.route('**/favorite', async (route) => {
  448 |         await route.fulfill({
  449 |           status: 200,
  450 |           contentType: 'application/json',
  451 |           body: JSON.stringify([favoriteOffer]),
  452 |         });
  453 |       });
  454 | 
  455 |       await page.goto('/');
  456 | 
> 457 |       const favoriteReload = page.waitForResponse(
      |                                   ^ Error: page.waitForResponse: Test timeout of 30000ms exceeded.
  458 |         (response) =>
  459 |           response.url().endsWith('/favorite') &&
  460 |           response.request().method() === 'GET'
  461 |       );
  462 | 
  463 |       const result = await page.evaluate(async () => {
  464 |         const [{ loginAction }, { store }] = await Promise.all([
  465 |           import('/src/store/api-actions.ts'),
  466 |           import('/src/store/index.ts'),
  467 |         ]);
  468 | 
  469 |         await store.dispatch(
  470 |           loginAction({
  471 |             email: 'user@example.com',
  472 |             password: 'password1',
  473 |           })
  474 |         );
  475 | 
  476 |         return {
  477 |           user: store.getState().user,
  478 |           token: window.localStorage.getItem('six-cities-token'),
  479 |         };
  480 |       });
  481 | 
  482 |       await favoriteReload;
  483 | 
  484 |       const favoritesCount = await page.evaluate(async () => {
  485 |         const { store } = await import('/src/store/index.ts');
  486 |         return store.getState().offers.favoriteOffers.length;
  487 |       });
  488 | 
  489 |       expect(result.token).toBe('secret-token');
  490 |       expect(result.user).toEqual({
  491 |         authorizationStatus: 'AUTH',
  492 |         userEmail: 'user@example.com',
  493 |       });
  494 |       expect(favoritesCount).toBe(1);
  495 |     });
  496 | 
  497 |     test('logoutAction drops token and resets user state', async ({ page }) => {
  498 |       await page.route('**/login', async (route) => {
  499 |         await route.fulfill({
  500 |           status: 401,
  501 |           contentType: 'application/json',
  502 |           body: JSON.stringify({}),
  503 |         });
  504 |       });
  505 | 
  506 |       await page.goto('/');
  507 | 
  508 |       const result = await page.evaluate(async () => {
  509 |         const [{ logoutAction }, { store }] = await Promise.all([
  510 |           import('/src/store/api-actions.ts'),
  511 |           import('/src/store/index.ts'),
  512 |         ]);
  513 | 
  514 |         window.localStorage.setItem('six-cities-token', 'secret-token');
  515 |         store.dispatch(logoutAction());
  516 | 
  517 |         return {
  518 |           user: store.getState().user,
  519 |           token: window.localStorage.getItem('six-cities-token'),
  520 |         };
  521 |       });
  522 | 
  523 |       expect(result.token).toBeNull();
  524 |       expect(result.user).toEqual({
  525 |         authorizationStatus: 'NO_AUTH',
  526 |         userEmail: null,
  527 |       });
  528 |     });
  529 | });
  530 | 
```