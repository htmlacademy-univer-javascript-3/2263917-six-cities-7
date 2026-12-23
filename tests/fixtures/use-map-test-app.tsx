import { createRoot, Root } from 'react-dom/client';
import { useRef } from 'react';
import { useMap } from '../../src/hooks/use-map';
import { City } from '../../src/types/offer';

let root: Root | null = null;

type UseMapTestAppProps = {
  city: City;
};

const UseMapTestApp = ({ city }: UseMapTestAppProps) => {
  const mapRef = useRef<HTMLElement | null>(null);
  const map = useMap(mapRef, city);

  return (
    <>
      <div
        ref={mapRef}
        data-testid="map-container"
        style={{ width: '600px', height: '400px' }}
      />

      <output data-testid="map-state">
        {map
          ? `${map.getCenter().lat},${map.getCenter().lng},${map.getZoom()}`
          : 'loading'}
      </output>
    </>
  );
};

export const mountUseMapTestApp = (
  container: HTMLElement,
  city: City
) => {
  root = createRoot(container);
  root.render(<UseMapTestApp city={city} />);
};

export const updateUseMapTestApp = (city: City) => {
  root?.render(<UseMapTestApp city={city} />);
};
