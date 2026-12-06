import { createReducer } from '@reduxjs/toolkit';
import { changeCity, fillOffers, setAuthorizationStatus, setOffersDataLoadingStatus, setUserEmail } from './action';
import { AppState, AuthorizationStatus } from '../types/state';

const initialState: AppState = {
  activeCity: 'Paris',
  offers: [],
  isOffersDataLoading: true,
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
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
    });
});

export { reducer };
