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

export type AppState = {
  activeCity: string;
  offers: Offer[];
  isOffersDataLoading: boolean;
  authorizationStatus: AuthorizationStatus;
  userEmail: string | null;
  offerDetails: OfferDetails | null;
  isOfferDataLoading: boolean;
  nearbyOffers: Offer[];
  isNearbyOffersDataLoading: boolean;
  reviews: Review[];
  isReviewsDataLoading: boolean;
};
