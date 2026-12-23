import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { useState } from 'react';

import { store } from '../../src/store';
import { Offer } from '../../src/types/offer';
import { OfferCard } from '../../src/components/offer-card/offer-card';

const OfferCardTestApp = ({ offer }: { offer: Offer }) => {
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);

  return (
    <div>
      <output data-testid="active-offer">
        {activeOfferId ?? 'none'}
      </output>

      <OfferCard
        offer={offer}
        isActive={activeOfferId === offer.id}
        onOfferHover={setActiveOfferId}
      />
    </div>
  );
};

export const mountOfferCardTestApp = (
  container: HTMLElement,
  offer: Offer
) => {
  const root = createRoot(container);

  flushSync(() => {
    root.render(
      <Provider store={store}>
        <MemoryRouter>
          <OfferCardTestApp offer={offer} />
        </MemoryRouter>
      </Provider>
    );
  });

  return root;
};
