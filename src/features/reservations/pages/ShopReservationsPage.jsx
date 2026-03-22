import { useParams } from "react-router-dom";
import { useShopReservations } from "../hooks/useShopReservations";
import { ReservationCard } from "../../../components/booking/ReservationCard";

export default function ShopReservationsPage() {
  const { shopId } = useParams();
  const { data } = useShopReservations(shopId);
  const list = data?.reservations || data || [];

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold">Shop reservations</h2>
      {list.map((item) => (
        <ReservationCard key={item.id} item={item} />
      ))}
    </div>
  );
}
