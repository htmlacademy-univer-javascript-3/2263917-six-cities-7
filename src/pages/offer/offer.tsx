import { ReviewForm } from '../../components/review-form/review-form';
import { ReviewList } from '../../components/review-list/review-list';
import { NearbyList } from '../../components/nearby-list/nearby-list';
import { Map } from '../../components/map/map';
import { Header } from '../../components/header/header';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  fetchOfferAction,
  fetchNearbyOffersAction,
  fetchReviewsAction,
} from '../../store/api-actions';
import {
  selectIsOfferDataLoading,
  selectOfferDetails,
  selectNearbyOffers,
  selectReviews,
  selectAuthorizationStatus,
} from '../../store/selectors';
import { Spinner } from '../../components/spinner/spinner';
import { AuthorizationStatus } from '../../types/state';
import { AppRoute, NOT_FOUND_ROUTE } from '../../const/routes';
import { toggleFavoriteAction } from '../../store/api-actions';
import { FavoriteStatus, MAX_GALLERY_IMAGES, MAX_NEARBY_OFFERS, RATING_TO_PERCENT_MULTIPLIER } from '../../const/const';

export const OfferPage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const offer = useAppSelector(selectOfferDetails);
  const isOfferDataLoading = useAppSelector(selectIsOfferDataLoading);
  const nearbyOffers = useAppSelector(selectNearbyOffers);
  const reviews = useAppSelector(selectReviews);
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const navigate = useNavigate();

  const handleBookmarkClick = () => {
    if (!offer) {
      return;
    }

    if (authorizationStatus !== AuthorizationStatus.Auth) {
      navigate(AppRoute.Login);
      return;
    }

    dispatch(toggleFavoriteAction({
      offerId: offer.id,
      status: offer.isFavorite
        ? FavoriteStatus.Remove
        : FavoriteStatus.Add,
    }));
  };

  useEffect(() => {
    if (id) {
      dispatch(fetchOfferAction(id))
        .unwrap()
        .catch((error: unknown) => {
          if (error === 404) {
            navigate(NOT_FOUND_ROUTE);
          }
        });

      dispatch(fetchNearbyOffersAction(id));
      dispatch(fetchReviewsAction(id));
    }
  }, [dispatch, id, navigate]);

  if (isOfferDataLoading) {
    return <Spinner />;
  }

  if (!offer) {
    return null;
  }

  return (
    <div className="page">
      <Header />
      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              <div className="offer__gallery-container container">
                <div className="offer__gallery">
                  {offer.images.slice(0, MAX_GALLERY_IMAGES).map((image) => (
                    <div className="offer__image-wrapper" key={image}>
                      <img
                        className="offer__image"
                        src={image}
                        alt="Photo of accommodation"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {offer.isPremium && (
                <div className="offer__mark">
                  <span>Premium</span>
                </div>
              )}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">
                  {offer.title}
                </h1>
                <button
                  className={`offer__bookmark-button button${
                    offer.isFavorite ? ' offer__bookmark-button--active' : ''
                  }`}
                  onClick={handleBookmarkClick}
                  type="button"
                >
                  <svg className="offer__bookmark-icon" height="33" width="31">
                    <use xlinkHref="#icon-bookmark" />
                  </svg>
                  <span className="visually-hidden">
                    {offer.isFavorite ? 'In bookmarks' : 'To bookmarks'}
                  </span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span
                    style={{
                      width: `${Math.round(offer.rating) * RATING_TO_PERCENT_MULTIPLIER}%`,
                    }}
                  />
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{offer.rating}</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">{offer.type}</li>
                <li className="offer__feature offer__feature--bedrooms">
                  {offer.bedrooms} {offer.bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {offer.maxAdults} {offer.maxAdults === 1 ? 'adult' : 'adults'}
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">&euro;{offer.price}</b>
                <span className="offer__price-text"> night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {offer.goods.map((good) => (
                    <li className="offer__inside-item" key={good}>
                      {good}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div className={`offer__avatar-wrapper user__avatar-wrapper${offer.host.isPro ? ' offer__avatar-wrapper--pro' : ''}`}>
                    <img
                      alt="Host avatar"
                      className="offer__avatar user__avatar"
                      height="74"
                      src={offer.host.avatarUrl}
                      width="74"
                    />
                  </div>
                  <span className="offer__user-name">{offer.host.name}</span>
                  {offer.host.isPro && (
                    <span className="offer__user-status">Pro</span>
                  )}
                </div>
                <div className="offer__description">
                  <p className="offer__text">{offer.description}</p>
                </div>
              </div>
              <ReviewList reviews={reviews} />
              {authorizationStatus === AuthorizationStatus.Auth && <ReviewForm />}
            </div>
          </div>
          <section className="offer__map map">
            <Map
              city={offer.city}
              offers={nearbyOffers.slice(0, MAX_NEARBY_OFFERS)}
              activeOffer={offer}
              className="offer__map map"
            />
          </section>
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">Other places in the neighbourhood</h2>
            <NearbyList offers={nearbyOffers.slice(0, MAX_NEARBY_OFFERS)} />
          </section>
        </div>
      </main>
    </div>
  );
};
