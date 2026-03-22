import { useAuthStore } from "../../auth/store/authStore";
import { useStaffAgenda } from "../hooks/useStaffAgenda";
import { ReservationCard } from "../../../components/booking/ReservationCard";

export default function StaffAgendaPage() {
  const user = useAuthStore((s) => s.user);
  const { data } = useStaffAgenda(user?.id);
  const agenda = data?.reservations || data || [];

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold">My agenda</h2>
      {agenda.map((entry) => (
        <ReservationCard key={entry.id} item={entry} />
      ))}
    </div>
  );
}
