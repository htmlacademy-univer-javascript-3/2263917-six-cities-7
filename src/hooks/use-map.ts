import { useEffect, useState, MutableRefObject } from 'react';
import { Map as LeafletMap, TileLayer } from 'leaflet';

export const useMap = (
  mapRef: MutableRefObject<HTMLElement | null>
): LeafletMap | null => {
  const [map, setMap] = useState<LeafletMap | null>(null);

  useEffect(() => {
    if (mapRef.current === null) {
      return;
    }

    const instance = new LeafletMap(mapRef.current);

    const layer = new TileLayer(
      'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_54qv_1_56c41755c6fb6c93838c6d30',
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      }
    );

    instance.addLayer(layer);
    setMap(instance);

    return () => {
      instance.remove();
    };
  }, [mapRef]);

  return map;
};
