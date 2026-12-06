import { Offer } from '../types/offer';

export const filterOffersByCity = (offers: Offer[], city: string): Offer[] =>
  offers.filter((offer) => offer.city.name === city);
