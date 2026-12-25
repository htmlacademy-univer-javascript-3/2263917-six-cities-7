import { OfferList } from '../../components/offer-list/offer-list';
import { Map } from '../../components/map/map';
import { CityList } from '../../components/city-list/city-list';
import { changeCity } from '../../store/action';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { useState } from 'react';
import { CITIES } from '../../const/const';
import { SortOptions } from '../../components/sort-options/sort-options';
import { Spinner } from '../../components/spinner/spinner';
import { Header } from '../../components/header/header';
import {
  selectActiveCity,
  selectIsOffersDataLoading,
  selectOffersByCity,
  selectSortedOffers,
} from '../../store/selectors';
import { SortType } from '../../utils/sort-offers';
import { EmptyMain } from '../../components/empty-main/empty-main';

export const MainPage = () => {
  const dispatch = useAppDispatch();
  const activeCity = useAppSelector(selectActiveCity);
  const isOffersDataLoading = useAppSelector(selectIsOffersDataLoading);
  const filteredOffers = useAppSelector(selectOffersByCity);
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const activeCityData = CITIES.find((city) => city.name === activeCity);
  const [sortType, setSortType] = useState<SortType>('Popular');
  const sortedOffers = useAppSelector((state) =>
    selectSortedOffers(state, sortType)
  );
  const isEmpty = !isOffersDataLoading && filteredOffers.length === 0;

  const renderCitiesContent = () => {
    if (isEmpty) {
      return (
        <div className="cities__places-container cities__places-container--empty container">
          <EmptyMain city={activeCity} />
          <div className="cities__right-section" />
        </div>
      );
    }

    return (
      <div className="cities__places-container container">
        <section className="cities__places places">
          <h2 className="visually-hidden">Places</h2>
          <b className="places__found">
            {filteredOffers.length}{' '}
            {filteredOffers.length === 1 ? 'place' : 'places'} to stay in{' '}
            {activeCity}
          </b>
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
    );
  };

  return (
    <div className="page page--gray page--main">
      <Header />
      <main
        className={`page__main page__main--index${
          isEmpty ? ' page__main--index-empty' : ''
        }`}
      >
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
          {renderCitiesContent()}
        </div>
      </main>
    </div>
  );
};
