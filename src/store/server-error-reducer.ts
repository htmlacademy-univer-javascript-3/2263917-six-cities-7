import { createAction, createReducer, isRejected } from '@reduxjs/toolkit';
import { HTTP_SERVER_ERROR_STATUS_CODE } from '../const';

export const clearServerError = createAction('serverError/clear');

type ServerErrorState = {
  isServerError: boolean;
};

const initialState: ServerErrorState = {
  isServerError: false,
};

const serverErrorReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(clearServerError, (state) => {
      state.isServerError = false;
    })
    .addMatcher(isRejected, (state, action) => {
      if (
        action.type === 'data/postReview/rejected' ||
        action.type === 'user/login/rejected'
      ) {
        return;
      }

      const status =
        typeof action.payload === 'number' ? action.payload : undefined;

      const message = action.error.message ?? '';

      const isServerUnavailable =
        (status !== undefined && status >= HTTP_SERVER_ERROR_STATUS_CODE) ||
        /Network Error|timeout|ERR_NETWORK|ERR_INTERNET_DISCONNECTED|ECONNABORTED|Request failed with status code 5\d\d/i.test(
          message
        );

      if (isServerUnavailable) {
        state.isServerError = true;
      }
    });
});

export { serverErrorReducer };
