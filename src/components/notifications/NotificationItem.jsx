import { Card } from "../ui/Card";
import { useTranslation } from "react-i18next";

export const NotificationItem = ({ item }) => {
  const { t } = useTranslation();

  return (
    <Card className={item.read ? "opacity-70" : ""}>
      <p className="font-medium">{item.title || t("notifications:titleFallback")}</p>
      <p className="mt-1 text-sm text-slate-600">{item.message}</p>
    </Card>
  );
};
