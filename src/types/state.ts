import { store } from '../store';
import { Offer } from './offer';

export type State = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export type AppState = {
  activeCity: string;
  offers: Offer[];
  isOffersDataLoading: boolean;
};
