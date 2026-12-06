import { createReducer } from '@reduxjs/toolkit';
import {
  fillReviews,
  setReviewsDataLoadingStatus,
  addReview,
} from './action';
import { ReviewsState } from '../types/state';

const initialState: ReviewsState = {
  reviews: [],
  isReviewsDataLoading: false,
};

const reviewsReducer = createReducer(initialState, (builder) => {
  builder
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

export { reviewsReducer };
