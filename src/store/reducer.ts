import { combineReducers } from '@reduxjs/toolkit';
import { offersReducer } from './offers-reducer';
import { userReducer } from './user-reducer';
import { reviewsReducer } from './reviews-reducer';
import { serverErrorReducer } from './server-error-reducer';

export const reducer = combineReducers({
  offers: offersReducer,
  user: userReducer,
  reviews: reviewsReducer,
  serverError: serverErrorReducer,
});
