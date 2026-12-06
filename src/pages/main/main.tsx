import { Link } from 'react-router-dom';
import { AppRoute } from '../../const/routes';
import { OfferList } from '../../components/offer-list/offer-list';
import { Map } from '../../components/map/map';
import { CityList } from '../../components/city-list/city-list';
import { changeCity } from '../../store/action';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { selectActiveCity, selectOffers, selectIsOffersDataLoading } from '../../store/selectors';
import { filterOffersByCity } from '../../utils/offer';
import { useState } from 'react';
import { CITIES } from '../../const/const';
import { SortOptions } from '../../components/sort-options/sort-options';
import { SortType, sortOffers } from '../../utils/sort-offers';
import { Spinner } from '../../components/spinner/spinner';

export const MainPage = () => {
  const dispatch = useAppDispatch();
  const activeCity = useAppSelector(selectActiveCity);
  const offers = useAppSelector(selectOffers);
  const isOffersDataLoading = useAppSelector(selectIsOffersDataLoading);
  const filteredOffers = filterOffersByCity(offers, activeCity);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const activeCityData = CITIES.find((city) => city.name === activeCity);
  const [sortType, setSortType] = useState<SortType>('Popular');
  const sortedOffers = sortOffers(filteredOffers, sortType);

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active" to={AppRoute.Main}>
                <img
                  alt="6 cities logo"
                  className="header__logo"
                  height="41"
                  src="img/logo.svg"
                  width="81"
                />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <li className="header__nav-item user">
                  <Link
                    className="header__nav-link header__nav-link--profile"
                    to={AppRoute.Main}
                  >
                    <div className="header__avatar-wrapper user__avatar-wrapper"></div>
                    <span className="header__user-name user__name">
                    Oliver.conner@gmail.com
                    </span>
                    <span className="header__favorite-count">3</span>
                  </Link>
                </li>
                <li className="header__nav-item">
                  <Link className="header__nav-link" to={AppRoute.Main}>
                    <span className="header__signout">Sign out</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CityList
              activeCity={activeCity}
              onCityChange={(city) => dispatch(changeCity(city))}
            />
          </section>
        </div>
        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
              <b className="places__found">{filteredOffers.length} places to stay in {activeCity}</b>
              <SortOptions
                activeSortType={sortType}
                onSortTypeChange={setSortType}
              />
              {isOffersDataLoading ? (
                <Spinner />
              ) : (
                <OfferList
                  offers={sortedOffers}
                  activeOfferId={activeOfferId}
                  onOfferHover={setActiveOfferId}
                />
              )}
            </section>
            <div className="cities__right-section">
              {activeCityData && (
                <Map
                  city={activeCityData}
                  offers={filteredOffers}
                  activeOfferId={activeOfferId}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
