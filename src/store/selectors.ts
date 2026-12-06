import { State } from '../types/state';

export const selectActiveCity = (state: State) => state.activeCity;
export const selectOffers = (state: State) => state.offers;

export const selectIsOffersDataLoading = (state: State) =>
  state.isOffersDataLoading;

export const selectAuthorizationStatus = (state: State) =>
  state.authorizationStatus;

export const selectUserEmail = (state: State) => state.userEmail;

export const selectOfferDetails = (state: State) => state.offerDetails;

export const selectIsOfferDataLoading = (state: State) =>
  state.isOfferDataLoading;

export const selectNearbyOffers = (state: State) => state.nearbyOffers;

export const selectIsNearbyOffersDataLoading = (state: State) =>
  state.isNearbyOffersDataLoading;

export const selectReviews = (state: State) => state.reviews;
