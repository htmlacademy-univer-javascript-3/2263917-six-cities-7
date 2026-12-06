import { Navigate } from 'react-router-dom';
import { AppRoute } from '../../const/routes';
import { useAppSelector } from '../../hooks';
import { selectAuthorizationStatus } from '../../store/selectors';
import { AuthorizationStatus } from '../../types/state';
import { Spinner } from '../spinner/spinner';

type PublicRouteProps = {
  children: JSX.Element;
};

export const PublicRoute = ({ children }: PublicRouteProps) => {
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <Spinner />;
  }

  return authorizationStatus === AuthorizationStatus.NoAuth
    ? children
    : <Navigate to={AppRoute.Main} />;
};
