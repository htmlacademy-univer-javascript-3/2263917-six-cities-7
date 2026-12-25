import { Link, useNavigate } from 'react-router-dom';
import { AppRoute } from '../../const/routes';
import { getOfferRoute } from '../../const/routes';
import { Offer } from '../../types/offer';
import { memo } from 'react';
import { toggleFavoriteAction } from '../../store/api-actions';
import { AuthorizationStatus } from '../../types/state';
import { selectAuthorizationStatus } from '../../store/selectors';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { FavoriteStatus, RATING_TO_PERCENT_MULTIPLIER } from '../../const/const';

type OfferCardVariant = 'cities' | 'near-places';

type OfferCardProps = {
  offer: Offer;
  variant?: OfferCardVariant;
  isActive?: boolean;
  onOfferHover?: (id: string | null) => void;
};

export const OfferCard = memo(({ offer, variant = 'cities', isActive, onOfferHover }: OfferCardProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);

  const handleBookmarkClick = () => {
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

  return (
    <article
      className={`${variant}__card place-card${isActive ? ' place-card--active' : ''}`}
      onMouseEnter={() => onOfferHover?.(offer.id)}
      onMouseLeave={() => onOfferHover?.(null)}
    >
      {offer.isPremium && (
        <div className="place-card__mark">
          <span>Premium</span>
        </div>
      )}
      <div className={`${variant}__image-wrapper place-card__image-wrapper`}>
        <img
          alt="Place image"
          className="place-card__image"
          height="200"
          src={offer.previewImage}
          width="260"
        />
      </div>
      <div className={`${variant}__card-info place-card__info`}>
        <div className="place-card__price-wrapper">
          <div className="place-card__price">
            <b className="place-card__price-value">&euro;{offer.price}</b>
            <span className="place-card__price-text">/ night</span>
          </div>
          <button
            className={`place-card__bookmark-button button${
              offer.isFavorite ? ' place-card__bookmark-button--active' : ''
            }`}
            onClick={handleBookmarkClick}
            type="button"
          >
            <svg
              className="place-card__bookmark-icon"
              height="19"
              width="18"
            >
              <use xlinkHref="#icon-bookmark" />
            </svg>
            <span className="visually-hidden">
              {offer.isFavorite ? 'In bookmarks' : 'To bookmarks'}
            </span>
          </button>
        </div>
        <div className="place-card__rating rating">
          <div className="place-card__stars rating__stars">
            <span style={{ width: `${Math.round(offer.rating) * RATING_TO_PERCENT_MULTIPLIER}%` }} />
            <span className="visually-hidden">Rating</span>
          </div>
        </div>
        <h2 className="place-card__name">
          <Link to={getOfferRoute(offer.id)}>{offer.title}</Link>
        </h2>
        <p className="place-card__type">{offer.type}</p>
      </div>
    </article>
  );
});

OfferCard.displayName = 'OfferCard';
