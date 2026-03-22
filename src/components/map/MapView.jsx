import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import { useTranslation } from "react-i18next";
import "leaflet/dist/leaflet.css";

const Recenter = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView([center.lat, center.lng]);
  }, [center, map]);
  return null;
};

export const MapView = ({ center, shops = [], selectedShop, onSelect }) => {
  const { t } = useTranslation();
  const defaultCenter = center || { lat: 33.5731, lng: -7.5898 };

  const buildIcon = (selected = false) =>
    L.divIcon({
      className: "",
      html: `<div style="display:grid;place-items:center;width:${selected ? "34" : "28"}px;height:${selected ? "34" : "28"}px;border-radius:999px;background:${selected ? "#0A1A2F" : "#007BFF"};border:3px solid #ffffff;box-shadow:0 10px 20px -10px rgba(10,26,47,0.7)"><div style="width:7px;height:7px;border-radius:999px;background:#FFD700"></div></div>`,
      iconSize: selected ? [34, 34] : [28, 28],
      iconAnchor: selected ? [17, 17] : [14, 14]
    });

  return (
    <MapContainer center={[defaultCenter.lat, defaultCenter.lng]} zoom={13} className="h-full w-full rounded-3xl">
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap" />
      <Recenter center={center} />
      {shops.map((shop) => (
        <Marker
          key={shop.id}
          position={[shop.location?.lat || shop.lat || defaultCenter.lat, shop.location?.lng || shop.lng || defaultCenter.lng]}
          icon={buildIcon(selectedShop?.id === shop.id)}
          eventHandlers={{ click: () => onSelect?.(shop) }}
        >
          <Popup>
            <div className="space-y-2">
              <p className="font-semibold">{shop.name}</p>
              <p className="text-xs text-slate-500">{shop.category || t("business:fallbackCategory")}</p>
            </div>
          </Popup>
        </Marker>
      ))}
      {selectedShop ? null : null}
    </MapContainer>
  );
};
