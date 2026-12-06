import { Offer } from '../types/offer';

export const SORT_TYPES = [
  'Popular',
  'Price: low to high',
  'Price: high to low',
  'Top rated first',
] as const;

export type SortType = (typeof SORT_TYPES)[number];

export const sortOffers = (offers: Offer[], sortType: SortType): Offer[] => {
  switch (sortType) {
    case 'Price: low to high':
      return [...offers].sort((a, b) => a.price - b.price);
    case 'Price: high to low':
      return [...offers].sort((a, b) => b.price - a.price);
    case 'Top rated first':
      return [...offers].sort((a, b) => b.rating - a.rating);
    case 'Popular':
    default:
      return offers;
  }
};
