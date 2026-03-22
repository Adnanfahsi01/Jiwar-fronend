import { useNotifications } from "../hooks/useNotifications";
import { useReadNotifications } from "../hooks/useReadNotifications";
import { useTranslation } from "react-i18next";
import { NotificationList } from "../../../components/notifications/NotificationList";
import { Button } from "../../../components/ui/Button";
import { EmptyState } from "../../../components/ui/EmptyState";

export default function NotificationsPage() {
  const { t } = useTranslation();
  const { data } = useNotifications();
  const { readAll } = useReadNotifications();
  const list = data?.notifications || data || [];

  if (!list.length) {
    return <EmptyState title={t("notifications:none")} description={t("notifications:noneDesc")} />;
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <Button variant="ghost" onClick={() => readAll.mutate()}>{t("notifications:markAll")}</Button>
      </div>
      <NotificationList items={list} />
    </div>
  );
}
