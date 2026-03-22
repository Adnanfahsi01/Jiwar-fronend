import { BottomSheet } from "../ui/BottomSheet";
import { ShopCard } from "../business/ShopCard";

export const NearbyShopsSheet = ({ open, shops, onSelect, onReserve }) => {
  return (
    <BottomSheet open={open}>
      <div className="max-h-[52vh] space-y-3 overflow-auto pb-3">
        {shops.map((shop) => (
          <ShopCard key={shop.id} shop={shop} onSelect={onSelect} onReserve={onReserve} />
        ))}
      </div>
    </BottomSheet>
  );
};
