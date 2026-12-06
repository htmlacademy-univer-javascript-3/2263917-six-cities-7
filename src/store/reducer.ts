import { createReducer } from '@reduxjs/toolkit';
import { changeCity, fillOffers } from './action';
import { AppState } from '../types/state';

const initialState: AppState = {
  activeCity: 'Paris',
  offers: [],
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.activeCity = action.payload;
    })
    .addCase(fillOffers, (state, action) => {
      state.offers = action.payload;
    });
});

export { reducer };
