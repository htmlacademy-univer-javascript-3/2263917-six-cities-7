import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import { store } from '../../src/store';
import { setAuthorizationStatus } from '../../src/store/action';
import { AuthorizationStatus } from '../../src/types/state';
import { PublicRoute } from '../../src/components/public-route/public-route';

export const mountPublicRouteTestApp = (
  container: HTMLElement,
  status: AuthorizationStatus
) => {
  store.dispatch(setAuthorizationStatus(status));

  const root = createRoot(container);

  flushSync(() => {
    root.render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/login']}>
          <Routes>
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <div data-testid="public-content">
                    Public page
                  </div>
                </PublicRoute>
              }
            />
            <Route
              path="/"
              element={<div data-testid="main-page">Main page</div>}
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
  });

  return root;
};
