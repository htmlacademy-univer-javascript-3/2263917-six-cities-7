import { configureStore } from '@reduxjs/toolkit';
import { reducer } from './reducer';
import { createAPI } from '../services/api';

export const api = createAPI();

export const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: api,
      },
    }),
});

export { reducer } from './reducer';
export { offersReducer } from './offers-reducer';
export { userReducer } from './user-reducer';
export { reviewsReducer } from './reviews-reducer';
export { serverErrorReducer, clearServerError } from './server-error-reducer';

export * from './action';
export * from './api-actions';
export * from './selectors';
