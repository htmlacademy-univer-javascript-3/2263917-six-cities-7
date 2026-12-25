import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainPage } from '../../pages/main/main';
import { LoginPage } from '../../pages/login/login';
import { FavoritesPage } from '../../pages/favorites/favorites';
import { NotFoundPage } from '../../pages/not-found/not-found';
import { OfferPage } from '../../pages/offer/offer';
import { PrivateRoute } from '../private-route/private-route';
import { AppRoute, NOT_FOUND_ROUTE } from '../../const/routes';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { checkAuthAction, fetchOffersAction } from '../../store/api-actions';
import { PublicRoute } from '../public-route/public-route';
import { selectIsServerError } from '../../store/selectors';
import { ServerErrorPage } from '../../pages/server-error/server-error';

export const App = () => {
  const dispatch = useAppDispatch();
  const isServerError = useAppSelector(selectIsServerError);

  useEffect(() => {
    dispatch(fetchOffersAction());
    dispatch(checkAuthAction());
  }, [dispatch]);

  return (
    <BrowserRouter>
      {isServerError ? (
        <ServerErrorPage />
      ) : (
        <Routes>
          <Route path={AppRoute.Main} element={<MainPage />} />
          <Route
            path={AppRoute.Login}
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route
            path={AppRoute.Favorites}
            element={
              <PrivateRoute>
                <FavoritesPage />
              </PrivateRoute>
            }
          />
          <Route path={AppRoute.Offer} element={<OfferPage />} />
          <Route path={NOT_FOUND_ROUTE} element={<NotFoundPage />} />
          <Route path={AppRoute.NotFound} element={<NotFoundPage />} />
        </Routes>
      )}
    </BrowserRouter>
  );
};
