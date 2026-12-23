import axios, { AxiosInstance } from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch, State } from '../types/state';
import { Offer, OfferDetails } from '../types/offer';
import { addReview, fillNearbyOffers, fillOfferDetails, fillOffers, setNearbyOffersDataLoadingStatus, setOfferDataLoadingStatus, setOffersDataLoadingStatus, fillFavoriteOffers, setFavoriteOffersDataLoadingStatus, updateFavoriteOffer } from './action';
import { APIRoute } from '../const/routes';
import { AuthInfo } from '../types/user';
import { AuthorizationStatus } from '../types/state';
import { setAuthorizationStatus, setUserEmail } from './action';
import { saveToken } from '../services/token';
import { dropToken } from '../services/token';
import { Review, ReviewData } from '../types/review';
import { fillReviews, setReviewsDataLoadingStatus } from './action';

export const fetchOffersAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'data/fetchOffers',
  async (_arg, { dispatch, extra: api }) => {
    dispatch(setOffersDataLoadingStatus(true));

    try {
      const { data } = await api.get<Offer[]>(APIRoute.Offers);
      dispatch(fillOffers(data));
    } finally {
      dispatch(setOffersDataLoadingStatus(false));
    }
  },
);

export const fetchFavoriteOffersAction = createAsyncThunk<
  void,
  undefined,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>(
  'data/fetchFavoriteOffers',
  async (_arg, { dispatch, extra: api }) => {
    dispatch(setFavoriteOffersDataLoadingStatus(true));

    try {
      const { data } = await api.get<Offer[]>(APIRoute.Favorite);
      dispatch(fillFavoriteOffers(data));
    } finally {
      dispatch(setFavoriteOffersDataLoadingStatus(false));
    }
  }
);

export const toggleFavoriteAction = createAsyncThunk<
  void,
  { offerId: string; status: number },
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>(
  'data/toggleFavorite',
  async ({ offerId, status }, { dispatch, extra: api }) => {
    const { data } = await api.post<Offer>(
      `${APIRoute.Favorite}/${offerId}/${status}`
    );

    dispatch(updateFavoriteOffer(data));
    dispatch(fetchFavoriteOffersAction());
  }
);

export const checkAuthAction = createAsyncThunk<void, undefined, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/checkAuth',
  async (_arg, { dispatch, extra: api }) => {
    try {
      const { data } = await api.get<AuthInfo>(APIRoute.Login);

      dispatch(setAuthorizationStatus(AuthorizationStatus.Auth));
      dispatch(setUserEmail(data.email));
      dispatch(fetchFavoriteOffersAction());
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        dispatch(setAuthorizationStatus(AuthorizationStatus.NoAuth));
        dispatch(setUserEmail(null));
        return;
      }

      throw error;
    }
  },
);

export const loginAction = createAsyncThunk<void, {
  email: string;
  password: string;
}, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'user/login',
  async ({ email, password }, { dispatch, extra: api }) => {
    const { data } = await api.post<AuthInfo>(APIRoute.Login, {
      email,
      password,
    });

    saveToken(data.token);
    dispatch(setAuthorizationStatus(AuthorizationStatus.Auth));
    dispatch(setUserEmail(data.email));
    dispatch(fetchFavoriteOffersAction());
  },
);

export const logoutAction = () => (dispatch: AppDispatch) => {
  dropToken();
  dispatch(setAuthorizationStatus(AuthorizationStatus.NoAuth));
  dispatch(setUserEmail(null));
};

export const fetchOfferAction = createAsyncThunk<
  OfferDetails,
  string,
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
    rejectValue: number;
  }
>(
  'data/fetchOffer',
  async (offerId, { dispatch, extra: api, rejectWithValue }) => {
    dispatch(setOfferDataLoadingStatus(true));

    try {
      const { data } = await api.get<OfferDetails>(
        `${APIRoute.Offers}/${offerId}`
      );

      dispatch(fillOfferDetails(data));

      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.status);
      }

      throw error;
    } finally {
      dispatch(setOfferDataLoadingStatus(false));
    }
  }
);

export const fetchNearbyOffersAction = createAsyncThunk<void, string, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'data/fetchNearbyOffers',
  async (offerId, { dispatch, extra: api }) => {
    dispatch(setNearbyOffersDataLoadingStatus(true));

    try {
      const { data } = await api.get<Offer[]>(
        `${APIRoute.Offers}/${offerId}/nearby`
      );

      dispatch(fillNearbyOffers(data));
    } finally {
      dispatch(setNearbyOffersDataLoadingStatus(false));
    }
  }
);

export const fetchReviewsAction = createAsyncThunk<void, string, {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
}>(
  'data/fetchReviews',
  async (offerId, { dispatch, extra: api }) => {
    dispatch(setReviewsDataLoadingStatus(true));

    try {
      const { data } = await api.get<Review[]>(
        `${APIRoute.Comments}/${offerId}`
      );

      dispatch(fillReviews(data));
    } finally {
      dispatch(setReviewsDataLoadingStatus(false));
    }
  }
);

export const postReviewAction = createAsyncThunk<
  Review,
  { offerId: string; reviewData: ReviewData },
  {
    dispatch: AppDispatch;
    state: State;
    extra: AxiosInstance;
  }
>(
  'data/postReview',
  async ({ offerId, reviewData }, { dispatch, extra: api }) => {
    const { data } = await api.post<Review>(
      `${APIRoute.Comments}/${offerId}`,
      reviewData
    );

    dispatch(addReview(data));

    return data;
  }
);
