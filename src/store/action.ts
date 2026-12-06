import { createAction } from '@reduxjs/toolkit';
import { Offer } from '../types/offer';
import { AuthorizationStatus } from '../types/state';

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
