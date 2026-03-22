import { ShopPreviewCard } from "../business/ShopPreviewCard";

export const ShopPreviewOverlay = ({ shop, onDetails, onReserve }) => {
  if (!shop) return null;
  return (
    <div className="absolute bottom-4 left-4 right-4 z-[700] md:left-auto md:right-4 md:w-96">
      <ShopPreviewCard shop={shop} onDetails={onDetails} onReserve={onReserve} />
    </div>
  );
};
