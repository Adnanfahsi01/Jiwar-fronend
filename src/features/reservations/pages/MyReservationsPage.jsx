import { useMyReservations } from "../hooks/useMyReservations";
import { useTranslation } from "react-i18next";
import { ReservationCard } from "../../../components/booking/ReservationCard";
import { EmptyState } from "../../../components/ui/EmptyState";

export default function MyReservationsPage() {
  const { t } = useTranslation();
  const { data } = useMyReservations();
  const reservations = data?.reservations || data || [];

  if (!reservations.length) {
    return <EmptyState title={t("reservation:noReservations")} description={t("reservation:noReservationsDesc")} />;
  }

  return (
    <div className="grid gap-3">
      {reservations.map((item) => (
        <ReservationCard key={item.id} item={item} />
      ))}
    </div>
  );
}
