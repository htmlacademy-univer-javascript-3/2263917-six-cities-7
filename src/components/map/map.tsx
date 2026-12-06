import { useRef, useEffect } from 'react';
import { Icon, Marker, layerGroup } from 'leaflet';
import { useMap } from '../../hooks/use-map';
import { City, Offer, OfferDetails } from '../../types/offer';
import 'leaflet/dist/leaflet.css';

const defaultCustomIcon = new Icon({
  iconUrl: 'img/pin.svg',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

const activeCustomIcon = new Icon({
  iconUrl: 'img/pin-active.svg',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

type MapProps = {
  city: City;
  offers: Offer[];
  activeOfferId?: string | null;
  activeOffer?: OfferDetails;
  className?: string;
};

export const Map = ({
  city,
  offers,
  activeOfferId,
  activeOffer,
  className = 'cities__map map',
}: MapProps) => {
  const mapRef = useRef(null);
  const map = useMap(mapRef, city);

  useEffect(() => {
    if (map) {
      const markerLayer = layerGroup().addTo(map);

      offers.forEach((offer) => {
        const marker = new Marker({
          lat: offer.location.latitude,
          lng: offer.location.longitude,
        });

        const icon = offer.id === activeOfferId
          ? activeCustomIcon
          : defaultCustomIcon;

        marker.setIcon(icon).addTo(markerLayer);
      });

      if (activeOffer) {
        const marker = new Marker({
          lat: activeOffer.location.latitude,
          lng: activeOffer.location.longitude,
        });

        marker.setIcon(activeCustomIcon).addTo(markerLayer);
      }

      return () => {
        map.removeLayer(markerLayer);
      };
    }
  }, [map, offers, activeOfferId, activeOffer]);

  useEffect(() => {
    if (map) {
      map.setView([city.location.latitude, city.location.longitude], city.location.zoom);
    }
  }, [map, city]);

  return <div className={className} ref={mapRef} />;
};
