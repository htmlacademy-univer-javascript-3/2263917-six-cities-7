import { Offer } from '../../types/offer';
import { OfferCard } from '../../components/offer-card/offer-card';
import { useAppSelector } from '../../hooks';
import { selectOffers } from '../../store/selectors';
import { Header } from '../../components/header/header';
import { useMemo } from 'react';

export const FavoritesPage = () => {
  const offers = useAppSelector(selectOffers);
  const favoriteOffers = useMemo(
    () => offers.filter((offer) => offer.isFavorite),
    [offers]
  );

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
    <div className='page'>
      <Header />
      <main className='page__main page__main--favorites'>
        <div className='page__favorites-container container'>
          <section className='favorites'>
            <h1 className='favorites__title'>Saved listing</h1>
            <ul className="favorites__list">
              {Object.entries(offersByCity).map(([city, cityOffers]) => (
                <li className="favorites__locations-items" key={city}>
                  <div className="favorites__locations locations locations--current">
                    <div className="locations__item">
                      <a className="locations__item-link" href="#">
                        <span>{city}</span>
                      </a>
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
        </div>
      </main>
      <footer className='footer container'>
        <a className='footer__logo-link' href='main.html'>
          <img
            alt='6 cities logo'
            className='footer__logo'
            height='33'
            src='img/logo.svg'
            width='64'
          />
        </a>
      </footer>
    </div>
  );
};
