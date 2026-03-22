import { NotificationItem } from "./NotificationItem";

export const NotificationList = ({ items = [] }) => (
  <div className="space-y-3">
    {items.map((item) => (
      <NotificationItem key={item.id} item={item} />
    ))}
  </div>
);
