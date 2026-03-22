import { Star, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

export const ShopCard = ({ shop, onSelect, onReserve }) => {
  const { t } = useTranslation();

  return (
    <Card className="cursor-pointer" onClick={() => onSelect?.(shop)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{shop.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{shop.category}</p>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600">{shop.description}</p>
        </div>
        <div className="rounded-xl bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
          <Star className="mr-1 inline h-3 w-3" />
          {shop.rating || "-"}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-slate-500">
          <MapPin className="mr-1 inline h-3.5 w-3.5" /> {shop.distanceKm?.toFixed?.(1) || "0.0"} {t("units.km")}
        </span>
        <Button className="px-3 py-1.5 text-xs" onClick={(e) => { e.stopPropagation(); onReserve?.(shop); }}>
          {t("actions.reserve")}
        </Button>
      </div>
    </Card>
  );
};
