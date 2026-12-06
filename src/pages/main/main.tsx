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
import { Header } from '../../components/header/header';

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
      <Header />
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
