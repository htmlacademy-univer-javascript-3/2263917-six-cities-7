import { createReducer } from '@reduxjs/toolkit';
import {
  changeCity,
  fillOffers,
  setOffersDataLoadingStatus,
  fillOfferDetails,
  setOfferDataLoadingStatus,
  fillNearbyOffers,
  setNearbyOffersDataLoadingStatus,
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
    });
});

export { offersReducer };
