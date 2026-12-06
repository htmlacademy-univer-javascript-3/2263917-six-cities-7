import { State } from '../types/state';

export const selectActiveCity = (state: State) => state.activeCity;
export const selectOffers = (state: State) => state.offers;

export const selectIsOffersDataLoading = (state: State) =>
  state.isOffersDataLoading;

export const selectAuthorizationStatus = (state: State) =>
  state.authorizationStatus;

export const selectUserEmail = (state: State) => state.userEmail;
