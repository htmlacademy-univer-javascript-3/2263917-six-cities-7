import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { store } from '../../src/store';
import { setAuthorizationStatus } from '../../src/store/action';
import { AuthorizationStatus } from '../../src/types/state';
import { PrivateRoute } from '../../src/components/private-route/private-route';

export const mountPrivateRouteTestApp = (
  container: HTMLElement,
  status: AuthorizationStatus
) => {
  store.dispatch(setAuthorizationStatus(status));

  const root = createRoot(container);

  root.render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/favorites']}>
        <Routes>
          <Route
            path="/favorites"
            element={
              <PrivateRoute>
                <div data-testid="protected-content">
                  Protected page
                </div>
              </PrivateRoute>
            }
          />
          <Route
            path="/login"
            element={<div data-testid="login-page">Login page</div>}
          />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

  return root;
};
