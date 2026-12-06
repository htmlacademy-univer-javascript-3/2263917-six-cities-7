import { createReducer } from '@reduxjs/toolkit';
import {
  changeCity,
  fillOffers,
  setOffersDataLoadingStatus,
  setAuthorizationStatus,
  setUserEmail,
  fillOfferDetails,
  setOfferDataLoadingStatus,
  fillNearbyOffers,
  setNearbyOffersDataLoadingStatus,
  fillReviews,
  setReviewsDataLoadingStatus,
  addReview,
} from './action';
import { AppState, AuthorizationStatus } from '../types/state';

const initialState: AppState = {
  activeCity: 'Paris',
  offers: [],
  isOffersDataLoading: true,
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
  offerDetails: null,
  isOfferDataLoading: false,
  nearbyOffers: [],
  isNearbyOffersDataLoading: false,
  reviews: [],
  isReviewsDataLoading: false,
};

const reducer = createReducer(initialState, (builder) => {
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
    .addCase(setAuthorizationStatus, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUserEmail, (state, action) => {
      state.userEmail = action.payload;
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
    .addCase(fillReviews, (state, action) => {
      state.reviews = action.payload;
    })
    .addCase(setReviewsDataLoadingStatus, (state, action) => {
      state.isReviewsDataLoading = action.payload;
    })
    .addCase(addReview, (state, action) => {
      state.reviews.push(action.payload);
    });
});

export { reducer };
