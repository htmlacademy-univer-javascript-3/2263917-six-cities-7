import { store } from '../store';
import { Offer, OfferDetails } from './offer';
import { Review } from './review';

export type State = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN',
}

export type OffersState = {
  activeCity: string;
  offers: Offer[];
  isOffersDataLoading: boolean;
  offerDetails: OfferDetails | null;
  isOfferDataLoading: boolean;
  nearbyOffers: Offer[];
  isNearbyOffersDataLoading: boolean;
  favoriteOffers: Offer[];
  isFavoriteOffersDataLoading: boolean;
};

export type UserState = {
  authorizationStatus: AuthorizationStatus;
  userEmail: string | null;
};

export type ReviewsState = {
  reviews: Review[];
  isReviewsDataLoading: boolean;
};
