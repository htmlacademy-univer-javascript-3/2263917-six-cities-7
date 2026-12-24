import { useAppDispatch } from '../../hooks';
import { clearServerError } from '../../store/server-error-reducer';
import {
  checkAuthAction,
  fetchOffersAction,
} from '../../store/api-actions';

export const ServerErrorPage = () => {
  const dispatch = useAppDispatch();

  const handleRetry = () => {
    dispatch(clearServerError());
    dispatch(fetchOffersAction());
    dispatch(checkAuthAction());
  };

  return (
    <div className="page">
      <h1>Server is temporarily unavailable</h1>
      <p>
        Something went wrong. Please try again later.
      </p>
      <button type="button" onClick={handleRetry}>
        Попробовать снова
      </button>
    </div>
  );
};
