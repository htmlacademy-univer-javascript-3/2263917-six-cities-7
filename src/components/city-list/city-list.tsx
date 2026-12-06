
import { CITIES } from '../../const/const';

type CityListProps = {
  activeCity: string;
  onCityChange: (city: string) => void;
};

export const CityList = ({ activeCity, onCityChange }: CityListProps) => (
  <ul className="locations__list tabs__list">
    {CITIES.map((city) => (
      <li className="locations__item" key={city.name}>
        <a
          className={`locations__item-link tabs__item${
            city.name === activeCity ? ' tabs__item--active' : ''
          }`}
          href="#"
          onClick={(evt) => {
            evt.preventDefault();
            onCityChange(city.name);
          }}
        >
          <span>{city.name}</span>
        </a>
      </li>
    ))}
  </ul>
);
