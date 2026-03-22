import { ShopCard } from "../business/ShopCard";

export const DiscoverResultsPanel = ({ shops = [], onSelect, onReserve }) => (
  <div className="space-y-3 overflow-auto">
    {shops.map((shop) => (
      <ShopCard key={shop.id} shop={shop} onSelect={onSelect} onReserve={onReserve} />
    ))}
  </div>
);
