import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import { SortOptions } from '../../src/components/sort-options/sort-options';
import { SortType } from '../../src/utils/sort-offers';

const SortOptionsTestApp = () => {
  const [sortType, setSortType] = useState<SortType>('Popular');

  return (
    <div>
      <SortOptions
        activeSortType={sortType}
        onSortTypeChange={setSortType}
      />
      <output data-testid="selected-sort">{sortType}</output>
      <button type="button">Outside</button>
    </div>
  );
};

export const mountSortOptionsTestApp = (container: HTMLElement) => {
  const root = createRoot(container);
  root.render(<SortOptionsTestApp />);
  return root;
};
