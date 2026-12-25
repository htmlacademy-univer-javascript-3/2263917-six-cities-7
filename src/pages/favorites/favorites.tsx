import { Link } from 'react-router-dom';
import { Offer } from '../../types/offer';
import { OfferCard } from '../../components/offer-card/offer-card';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { selectFavoriteOffers, selectIsFavoriteOffersDataLoading, } from '../../store/selectors';
import { Header } from '../../components/header/header';
import { useEffect, useMemo } from 'react';
import { AppRoute } from '../../const/routes';
import { Spinner } from '../../components/spinner/spinner';
import { fetchFavoriteOffersAction } from '../../store/api-actions';


export const FavoritesPage = () => {
  const favoriteOffers = useAppSelector(selectFavoriteOffers);
  const isFavoriteOffersDataLoading = useAppSelector(
    selectIsFavoriteOffersDataLoading
  );
  const isFavoritesEmpty =
    !isFavoriteOffersDataLoading && favoriteOffers.length === 0;

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchFavoriteOffersAction());
  }, [dispatch]);

  const offersByCity = useMemo(
    () =>
      favoriteOffers.reduce<Record<string, Offer[]>>((acc, offer) => {
        const city = offer.city.name;

        if (!acc[city]) {
          acc[city] = [];
        }

        acc[city].push(offer);
        return acc;
      }, {}),
    [favoriteOffers]
  );

  return (
    <div className={`page${isFavoritesEmpty ? ' page--favorites-empty' : ''}`}>
      <Header />

      <main
        className={`page__main page__main--favorites${
          isFavoritesEmpty ? ' page__main--favorites-empty' : ''
        }`}
      >
        <div className="page__favorites-container container">
          {isFavoriteOffersDataLoading && <Spinner />}

          {!isFavoriteOffersDataLoading && isFavoritesEmpty && (
            <section className="favorites favorites--empty">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">
                  Save properties to narrow down search or plan your future trips.
                </p>
              </div>
            </section>
          )}

          {!isFavoriteOffersDataLoading && !isFavoritesEmpty && (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {Object.entries(offersByCity).map(([city, cityOffers]) => (
                  <li className="favorites__locations-items" key={city}>
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <div className="locations__item-link">
                          <span>{city}</span>
                        </div>
                      </div>
                    </div>
                    <div className="favorites__places">
                      {cityOffers.map((offer) => (
                        <OfferCard key={offer.id} offer={offer} />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <footer className="footer container">
        <Link className="footer__logo-link" to={AppRoute.Main}>
          <img
            alt="6 cities logo"
            className="footer__logo"
            height="33"
            src="img/logo.svg"
            width="64"
          />
        </Link>
      </footer>
    </div>
  );
};
