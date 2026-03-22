import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useShopDetails } from "../hooks/useShopDetails";
import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";

export default function ShopDetailsPage() {
  const { t } = useTranslation();
  const { shopId } = useParams();
  const navigate = useNavigate();
  const { data } = useShopDetails(shopId);
  const shop = data?.shop || data || {};

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Card className="p-0 overflow-hidden">
        <div className="h-56 bg-gradient-to-br from-brand-primary/80 via-sky-300 to-brand-gold/40" />
        <div className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">{shop.name || t("business:shopDetails")}</h1>
            {shop.rating ? <Badge>{shop.rating} / 5</Badge> : null}
          </div>
          <p className="text-sm text-slate-500">{shop.category}</p>
          <p className="text-sm">{shop.description || t("business:noDescription")}</p>
          <p className="text-sm text-slate-500">{shop.address || shop.area || t("business:addressUnavailable")}</p>
          <Button onClick={() => navigate(`/app/booking/${shopId}`)}>{t("actions.reserve")}</Button>
        </div>
      </Card>
    </div>
  );
}
