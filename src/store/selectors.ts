import { State } from '../types/state';
import { createSelector } from '@reduxjs/toolkit';
import { filterOffersByCity } from '../utils/offer';
import { sortOffers, SortType } from '../utils/sort-offers';

export const selectActiveCity = (state: State) => state.offers.activeCity;
export const selectOffers = (state: State) => state.offers.offers;

export const selectIsOffersDataLoading = (state: State) =>
  state.offers.isOffersDataLoading;

export const selectAuthorizationStatus = (state: State) =>
  state.user.authorizationStatus;

export const selectUserEmail = (state: State) => state.user.userEmail;

export const selectOfferDetails = (state: State) => state.offers.offerDetails;

export const selectIsOfferDataLoading = (state: State) =>
  state.offers.isOfferDataLoading;

export const selectNearbyOffers = (state: State) => state.offers.nearbyOffers;

export const selectReviews = (state: State) => state.reviews.reviews;

export const selectIsFavoriteOffersDataLoading = (state: State) =>
  state.offers.isFavoriteOffersDataLoading;

export const selectOffersByCity = createSelector(
  [selectOffers, selectActiveCity],
  (offers, activeCity) => filterOffersByCity(offers, activeCity)
);

export const selectSortedOffers = createSelector(
  [
    selectOffersByCity,
    (_state: State, sortType: SortType) => sortType,
  ],
  (offers, sortType) => sortOffers(offers, sortType)
);

export const selectFavoriteOffers = (state: State) =>
  state.offers.favoriteOffers;

export const selectFavoriteOffersCount = (state: State) => {
  const favoriteIds = new Set<string>();

  state.offers.favoriteOffers.forEach((offer) => {
    favoriteIds.add(offer.id);
  });

  state.offers.offers.forEach((offer) => {
    if (offer.isFavorite) {
      favoriteIds.add(offer.id);
    }
  });

  state.offers.nearbyOffers.forEach((offer) => {
    if (offer.isFavorite) {
      favoriteIds.add(offer.id);
    }
  });

  if (state.offers.offerDetails?.isFavorite) {
    favoriteIds.add(state.offers.offerDetails.id);
  }

  return favoriteIds.size;
};

export const selectIsServerError = (state: State) =>
  state.serverError.isServerError;
