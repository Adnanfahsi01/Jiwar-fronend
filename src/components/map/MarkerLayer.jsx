import { Marker } from "react-leaflet";

export const MarkerLayer = ({ shops = [], onSelect }) => (
  <>
    {shops.map((shop) => (
      <Marker
        key={shop.id}
        position={[shop.location?.lat || shop.lat, shop.location?.lng || shop.lng]}
        eventHandlers={{ click: () => onSelect?.(shop) }}
      />
    ))}
  </>
);
