import { createRoot, Root } from 'react-dom/client';
import { flushSync } from 'react-dom';

import { Map as MapComponent } from '../../src/components/map/map';
import { City, Offer, OfferDetails } from '../../src/types/offer';

type MapTestAppProps = {
  city: City;
  offers: Offer[];
  activeOfferId?: string | null;
  activeOffer?: OfferDetails;
};

let root: Root | null = null;

const MapTestApp = (props: MapTestAppProps) => (
  <MapComponent {...props} className="test-map" />
);

export const mountMapTestApp = (
  container: HTMLElement,
  props: MapTestAppProps
) => {
  root?.unmount();
  root = createRoot(container);

  flushSync(() => {
    root?.render(<MapTestApp {...props} />);
  });
};

export const updateMapTestApp = (props: MapTestAppProps) => {
  flushSync(() => {
    root?.render(<MapTestApp {...props} />);
  });
};
