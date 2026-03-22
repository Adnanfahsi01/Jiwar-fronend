export const ShopMarkerPopup = ({ shop }) => (
  <div>
    <p className="font-semibold">{shop?.name}</p>
    <p className="text-xs text-slate-500">{shop?.category}</p>
  </div>
);
