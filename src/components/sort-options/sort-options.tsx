import { useEffect, useRef, useState } from 'react';
import { SORT_TYPES, SortType } from '../../utils/sort-offers';

type SortOptionsProps = {
  activeSortType: SortType;
  onSortTypeChange: (sortType: SortType) => void;
};

export const SortOptions = ({
  activeSortType,
  onSortTypeChange,
}: SortOptionsProps) => {
  const [isOpened, setIsOpened] = useState(false);
  const sortRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const handleClickOutside = (evt: MouseEvent) => {
      if (
        sortRef.current &&
        !sortRef.current.contains(evt.target as Node)
      ) {
        setIsOpened(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSortTypeClick = (sortType: SortType) => {
    onSortTypeChange(sortType);
    setIsOpened(false);
  };

  return (
    <form
      action="#"
      className="places__sorting"
      method="get"
      ref={sortRef}
    >
      <span className="places__sorting-caption">Sort by</span>
      <span
        className="places__sorting-type"
        tabIndex={0}
        onClick={() => setIsOpened(!isOpened)}
      >
        {activeSortType}
        <svg className="places__sorting-arrow" height="4" width="7">
          <use xlinkHref="#icon-arrow-select" />
        </svg>
      </span>
      <ul
        className={`places__options places__options--custom${
          isOpened ? ' places__options--opened' : ''
        }`}
      >
        {SORT_TYPES.map((sortType) => (
          <li
            className={`places__option${
              sortType === activeSortType ? ' places__option--active' : ''
            }`}
            key={sortType}
            tabIndex={0}
            onClick={() => handleSortTypeClick(sortType)}
          >
            {sortType}
          </li>
        ))}
      </ul>
    </form>
  );
};
