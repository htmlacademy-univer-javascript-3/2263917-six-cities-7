export const NOT_FOUND_ROUTE = '/404';

export const AppRoute = {
  Main: '/',
  Login: '/login',
  Favorites: '/favorites',
  Offer: '/offer/:id',
  NotFound: '*',
} as const;

export const getOfferRoute = (id: string) => `/offer/${id}`;

export enum APIRoute {
  Offers = '/offers',
  Login = '/login',
  Comments = '/comments',
  Favorite = '/favorite',
}
