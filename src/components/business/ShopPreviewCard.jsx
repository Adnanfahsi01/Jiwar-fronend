import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { useTranslation } from "react-i18next";

export const ShopPreviewCard = ({ shop, onDetails, onReserve }) => {
  const { t } = useTranslation();

  return (
    <Card>
      <h3 className="font-semibold">{shop?.name}</h3>
      <p className="mt-1 text-sm text-slate-600">{shop?.category}</p>
      <div className="mt-3 flex gap-2">
        <Button variant="ghost" onClick={onDetails}>{t("actions.viewDetails")}</Button>
        <Button onClick={onReserve}>{t("actions.reserve")}</Button>
      </div>
    </Card>
  );
};
