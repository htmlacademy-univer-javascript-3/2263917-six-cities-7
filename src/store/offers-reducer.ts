import { createReducer } from '@reduxjs/toolkit';
import {
  changeCity,
  fillOffers,
  setOffersDataLoadingStatus,
  fillOfferDetails,
  setOfferDataLoadingStatus,
  fillNearbyOffers,
  setNearbyOffersDataLoadingStatus,
  fillFavoriteOffers,
  setFavoriteOffersDataLoadingStatus,
  updateFavoriteOffer,
  setAuthorizationStatus,
} from './action';
import { OffersState } from '../types/state';
import { AuthorizationStatus } from '../types/state';
import { DEFAULT_CITY_NAME } from '../const/const';

const initialState: OffersState = {
  activeCity: DEFAULT_CITY_NAME,
  offers: [],
  isOffersDataLoading: true,
  offerDetails: null,
  isOfferDataLoading: false,
  nearbyOffers: [],
  isNearbyOffersDataLoading: false,
  favoriteOffers: [],
  isFavoriteOffersDataLoading: false,
};

const offersReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.activeCity = action.payload;
    })
    .addCase(fillOffers, (state, action) => {
      const favoriteIds = new Set(
        state.favoriteOffers.map((offer) => offer.id)
      );

      state.offers = action.payload.map((offer) => ({
        ...offer,
        isFavorite: favoriteIds.has(offer.id),
      }));
    })
    .addCase(setOffersDataLoadingStatus, (state, action) => {
      state.isOffersDataLoading = action.payload;
    })
    .addCase(fillOfferDetails, (state, action) => {
      state.offerDetails = action.payload;
    })
    .addCase(setOfferDataLoadingStatus, (state, action) => {
      state.isOfferDataLoading = action.payload;
    })
    .addCase(fillNearbyOffers, (state, action) => {
      state.nearbyOffers = action.payload;
    })
    .addCase(setNearbyOffersDataLoadingStatus, (state, action) => {
      state.isNearbyOffersDataLoading = action.payload;
    })
    .addCase(fillFavoriteOffers, (state, action) => {
      state.favoriteOffers = action.payload;

      const favoriteIds = new Set(
        action.payload.map((offer) => offer.id)
      );

      state.offers = state.offers.map((offer) => ({
        ...offer,
        isFavorite: favoriteIds.has(offer.id),
      }));

      state.nearbyOffers = state.nearbyOffers.map((offer) => ({
        ...offer,
        isFavorite: favoriteIds.has(offer.id),
      }));

      if (state.offerDetails) {
        state.offerDetails.isFavorite = favoriteIds.has(
          state.offerDetails.id
        );
      }
    })
    .addCase(setFavoriteOffersDataLoadingStatus, (state, action) => {
      state.isFavoriteOffersDataLoading = action.payload;
    })
    .addCase(updateFavoriteOffer, (state, action) => {
      const updatedOffer = action.payload;

      if (updatedOffer.isFavorite) {
        const alreadyExists = state.favoriteOffers.some(
          (offer) => offer.id === updatedOffer.id
        );

        if (!alreadyExists) {
          state.favoriteOffers.push(updatedOffer);
        }
      } else {
        state.favoriteOffers = state.favoriteOffers.filter(
          (offer) => offer.id !== updatedOffer.id
        );
      }

      state.offers = state.offers.map((offer) =>
        offer.id === updatedOffer.id ? updatedOffer : offer
      );

      state.nearbyOffers = state.nearbyOffers.map((offer) =>
        offer.id === updatedOffer.id ? updatedOffer : offer
      );

      if (state.offerDetails?.id === updatedOffer.id) {
        state.offerDetails.isFavorite = updatedOffer.isFavorite;
      }
    })
    .addCase(setAuthorizationStatus, (state, action) => {
      if (action.payload === AuthorizationStatus.NoAuth) {
        state.offers = state.offers.map((offer) => ({
          ...offer,
          isFavorite: false,
        }));

        state.nearbyOffers = state.nearbyOffers.map((offer) => ({
          ...offer,
          isFavorite: false,
        }));

        state.favoriteOffers = [];

        if (state.offerDetails) {
          state.offerDetails.isFavorite = false;
        }
      }
    });
});

export { offersReducer };
