import { Link } from 'react-router-dom';
import { AppRoute } from '../../const/routes';
import { OfferList } from '../../components/offer-list/offer-list';
import { Map } from '../../components/map/map';
import { CityList } from '../../components/city-list/city-list';
import { changeCity } from '../../store/action';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { selectActiveCity, selectOffers } from '../../store/selectors';
import { filterOffersByCity } from '../../utils/offer';
import { useState } from 'react';
import { CITIES } from '../../const/const';

export const MainPage = () => {
  const dispatch = useAppDispatch();
  const activeCity = useAppSelector(selectActiveCity);
  const offers = useAppSelector(selectOffers);
  const filteredOffers = filterOffersByCity(offers, activeCity);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const activeCityData = CITIES.find((city) => city.name === activeCity);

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
              <form action="#" className="places__sorting" method="get">
                <span className="places__sorting-caption">Sort by</span>
                <span className="places__sorting-type" tabIndex={0}>
                Popular
                  <svg className="places__sorting-arrow" height="4" width="7">
                    <use xlinkHref="#icon-arrow-select" />
                  </svg>
                </span>
                <ul className="places__options places__options--custom places__options--opened">
                  <li
                    className="places__option places__option--active"
                    tabIndex={0}
                  >
                  Popular
                  </li>
                  <li className="places__option" tabIndex={0}>
                  Price: low to high
                  </li>
                  <li className="places__option" tabIndex={0}>
                  Price: high to low
                  </li>
                  <li className="places__option" tabIndex={0}>
                  Top rated first
                  </li>
                </ul>
              </form>
              <OfferList
                offers={filteredOffers}
                activeOfferId={activeOfferId}
                onOfferHover={setActiveOfferId}
              />
            </section>
            <div className="cities__right-section">
              {activeCityData && (
                <Map city={activeCityData} offers={filteredOffers} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
