import { City } from '../types/offer';

export const REVIEW_MIN_LENGTH = 50;
export const REVIEW_MAX_LENGTH = 300;

export const RATING_VALUES = [5, 4, 3, 2, 1] as const;

export const MAX_REVIEWS = 10;

export const CITIES: City[] = [
  { name: 'Paris', location: { latitude: 48.8566, longitude: 2.3522, zoom: 10 } },
  { name: 'Cologne', location: { latitude: 50.9375, longitude: 6.9603, zoom: 10 } },
  { name: 'Brussels', location: { latitude: 50.8503, longitude: 4.3517, zoom: 10 } },
  { name: 'Amsterdam', location: { latitude: 52.374, longitude: 4.88969, zoom: 10 } },
  { name: 'Hamburg', location: { latitude: 53.5511, longitude: 9.9937, zoom: 10 } },
  { name: 'Dusseldorf', location: { latitude: 51.2277, longitude: 6.7735, zoom: 10 } },
];

export enum FavoriteStatus {
  Remove = 0,
  Add = 1,
}

export const MAX_GALLERY_IMAGES = 6;
export const MAX_NEARBY_OFFERS = 3;
export const RATING_TO_PERCENT_MULTIPLIER = 20;

export const DEFAULT_CITY_NAME = CITIES[0].name;
export const REVIEW_SUBMIT_ERROR_MESSAGE =
  'Failed to send review. Please try again.';
