import { useFavorites } from "../hooks/useFavorites";
import { useTranslation } from "react-i18next";
import { EmptyState } from "../../../components/ui/EmptyState";
import { ShopCard } from "../../../components/business/ShopCard";

export default function FavoritesPage() {
  const { t } = useTranslation();
  const { data } = useFavorites();
  const shops = data?.shops || data || [];

  if (!shops.length) {
    return <EmptyState title={t("user:noFavorites")} description={t("user:noFavoritesDesc")} />;
  }

  return (
    <div className="grid gap-3">
      {shops.map((shop) => (
        <ShopCard key={shop.id} shop={shop} />
      ))}
    </div>
  );
}
