import { Card } from "../ui/Card";

export const ReservationCard = ({ item }) => (
  <Card>
    <p className="font-semibold">{item.shopName || item.shop?.name || "Shop"}</p>
    <p className="mt-1 text-sm text-slate-500">{item.date} - {item.time}</p>
    <p className="mt-2 text-xs uppercase tracking-wide text-brand-primary">{item.status}</p>
  </Card>
);
