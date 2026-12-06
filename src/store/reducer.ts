import { createReducer } from '@reduxjs/toolkit';
import { changeCity, fillOffers, setOffersDataLoadingStatus } from './action';
import { AppState } from '../types/state';

const initialState: AppState = {
  activeCity: 'Paris',
  offers: [],
  isOffersDataLoading: true,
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
    });
});

export { reducer };
