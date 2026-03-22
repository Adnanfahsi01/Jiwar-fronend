import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FilterChips } from "../../../components/common/FilterChips";
import { SearchBar } from "../../../components/common/SearchBar";
import { ShopCard } from "../../../components/business/ShopCard";
import { MapView } from "../../../components/map/MapView";
import { UserLocationButton } from "../../../components/map/UserLocationButton";
import { NearbyShopsSheet } from "../../../components/map/NearbyShopsSheet";
import { ShopPreviewOverlay } from "../../../components/map/ShopPreviewOverlay";
import { useGeolocation } from "../../../hooks/useGeolocation";
import { useNearbyShops } from "../hooks/useNearbyShops";
import { useDiscoverStore } from "../store/discoverStore";
import { safeArray } from "../../../lib/utils";

export default function DiscoverPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const geo = useGeolocation();
  const {
    query,
    sortBy,
    selectedShop,
    radiusKm,
    userPosition,
    setQuery,
    setSortBy,
    setSelectedShop,
    setUserPosition
  } = useDiscoverStore();

  const location = geo.coords || userPosition;
  const { data } = useNearbyShops({ lat: location?.lat, lng: location?.lng, radiusKm });

  const shops = safeArray(data?.shops || data?.data || data);

  const filteredShops = useMemo(() => {
    let next = shops.filter((shop) => shop.name?.toLowerCase().includes(query.toLowerCase()));
    if (sortBy === "bestRating") next = [...next].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    if (sortBy === "mostPopular") next = [...next].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    return next;
  }, [shops, query, sortBy]);

  return (
    <section className="relative h-[calc(100vh-7rem)] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft md:grid md:grid-cols-[360px_1fr]">
      <div className="absolute left-3 right-3 top-3 z-[700] md:relative md:inset-0 md:flex md:flex-col md:gap-3 md:border-r md:border-slate-200 md:p-3">
        <SearchBar value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("actions.search")} />
        <FilterChips
          active={sortBy}
          onChange={setSortBy}
          items={[
            { value: "nearby", label: t("filters.nearby") },
            { value: "bestRating", label: t("filters.bestRating") },
            { value: "mostPopular", label: t("filters.mostPopular") }
          ]}
        />

        <div className="hidden space-y-3 overflow-auto md:block">
          {filteredShops.map((shop) => (
            <ShopCard
              key={shop.id}
              shop={shop}
              onSelect={setSelectedShop}
              onReserve={(value) => navigate(`/app/booking/${value.id}`)}
            />
          ))}
        </div>
      </div>

      <div className="h-full">
        <MapView center={location} shops={filteredShops} selectedShop={selectedShop} onSelect={setSelectedShop} />
      </div>

      <ShopPreviewOverlay
        shop={selectedShop}
        onDetails={() => selectedShop?.id && navigate(`/app/shops/${selectedShop.id}`)}
        onReserve={() => selectedShop?.id && navigate(`/app/booking/${selectedShop.id}`)}
      />

      <div className="absolute bottom-24 right-4 z-[700] md:bottom-6">
        <UserLocationButton
          onClick={() => {
            if (geo.coords) setUserPosition(geo.coords);
          }}
        />
      </div>

      <div className="md:hidden">
        <NearbyShopsSheet
          open
          shops={filteredShops}
          onSelect={setSelectedShop}
          onReserve={(value) => navigate(`/app/booking/${value.id}`)}
        />
      </div>
    </section>
  );
}
