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
} from './action';
import { OffersState } from '../types/state';

const initialState: OffersState = {
  activeCity: 'Paris',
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
      state.offers = action.payload;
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
    })
    .addCase(setFavoriteOffersDataLoadingStatus, (state, action) => {
      state.isFavoriteOffersDataLoading = action.payload;
    })
    .addCase(updateFavoriteOffer, (state, action) => {
      const updatedOffer = action.payload;

      state.offers = state.offers.map((offer) =>
        offer.id === updatedOffer.id ? updatedOffer : offer
      );

      state.nearbyOffers = state.nearbyOffers.map((offer) =>
        offer.id === updatedOffer.id ? updatedOffer : offer
      );

      if (state.offerDetails?.id === updatedOffer.id) {
        state.offerDetails.isFavorite = updatedOffer.isFavorite;
      }
    });
});

export { offersReducer };
