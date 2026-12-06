import { createAction } from '@reduxjs/toolkit';
import { Offer, OfferDetails } from '../types/offer';
import { AuthorizationStatus } from '../types/state';
import { Review } from '../types/review';

export const changeCity = createAction<string>('offers/changeCity');

export const fillOffers = createAction<Offer[]>('offers/fillOffers');

export const setOffersDataLoadingStatus = createAction<boolean>(
  'offers/setOffersDataLoadingStatus'
);

export const setAuthorizationStatus = createAction<AuthorizationStatus>(
  'user/setAuthorizationStatus'
);

export const setUserEmail = createAction<string | null>(
  'user/setUserEmail'
);

export const fillOfferDetails = createAction<OfferDetails>(
  'offers/fillOfferDetails'
);

export const setOfferDataLoadingStatus = createAction<boolean>(
  'offers/setOfferDataLoadingStatus'
);

export const fillNearbyOffers = createAction<Offer[]>(
  'offers/fillNearbyOffers'
);

export const setNearbyOffersDataLoadingStatus = createAction<boolean>(
  'offers/setNearbyOffersDataLoadingStatus'
);

export const fillReviews = createAction<Review[]>('data/fillReviews');

export const setReviewsDataLoadingStatus = createAction<boolean>(
  'data/setReviewsDataLoadingStatus'
);

export const addReview = createAction<Review>('data/addReview');

export const fillFavoriteOffers = createAction<Offer[]>(
  'offers/fillFavoriteOffers'
);

export const setFavoriteOffersDataLoadingStatus = createAction<boolean>(
  'offers/setFavoriteOffersDataLoadingStatus'
);

export const updateFavoriteOffer = createAction<Offer>(
  'offers/updateFavoriteOffer'
);
