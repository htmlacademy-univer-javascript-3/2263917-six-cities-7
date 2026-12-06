import { createReducer } from '@reduxjs/toolkit';
import {
  setAuthorizationStatus,
  setUserEmail,
} from './action';
import { AuthorizationStatus, UserState } from '../types/state';

const initialState: UserState = {
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
};

const userReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(setAuthorizationStatus, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUserEmail, (state, action) => {
      state.userEmail = action.payload;
    });
});

export { userReducer };
