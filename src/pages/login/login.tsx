import { Link, useNavigate } from 'react-router-dom';
import { AppRoute } from '../../const/routes';
import { FormEvent } from 'react';
import { useAppDispatch } from '../../hooks';
import { loginAction } from '../../store/api-actions';
import { useState } from 'react';
import { CITIES } from '../../const/const';
import { changeCity } from '../../store/action';

export const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [randomCity] = useState(
    () => CITIES[Math.floor(Math.random() * CITIES.length)]
  );

  const handleLoginFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const resultAction = await dispatch(loginAction({ email, password }));

    if (loginAction.fulfilled.match(resultAction)) {
      navigate(AppRoute.Main);
    }
  };

  return (
    <div className="page page--gray page--login">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link" to={AppRoute.Main}>
                <img
                  alt="6 cities logo"
                  className="header__logo"
                  height="41"
                  src="img/logo.svg"
                  width="81"
                />
              </Link>
            </div>
          </div>
        </div>
      </header>
      <main className="page__main page__main--login">
        <div className="page__login-container container">
          <section className="login">
            <h1 className="login__title">Sign in</h1>
            <form
              action="#"
              className="login__form form"
              method="post"
              onSubmit={(event) => {
                void handleLoginFormSubmit(event);
              }}
            >
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">E-mail</label>
                <input
                  className="login__input form__input"
                  name="email"
                  placeholder="Email"
                  required
                  type="email"
                />
              </div>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">Password</label>
                <input
                  className="login__input form__input"
                  name="password"
                  placeholder="Password"
                  required
                  type="password"
                  pattern="(?=.*[A-Za-z])(?=.*\d).+"
                  title="Password must contain at least one letter and one number"
                />
              </div>
              <button className="login__submit form__submit button" type="submit">
              Sign in
              </button>
            </form>
          </section>
          <section className="locations locations--login locations--current">
            <div className="locations__item">
              <Link
                className="locations__item-link"
                to={AppRoute.Main}
                onClick={() => dispatch(changeCity(randomCity.name))}
              >
                <span>{randomCity.name}</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
