export const ReservationStatusBadge = ({ status }) => {
  const palette = {
    pending: "bg-amber-100 text-amber-700",
    confirmed: "bg-emerald-100 text-emerald-700",
    canceled: "bg-rose-100 text-rose-700",
    completed: "bg-sky-100 text-sky-700"
  };

  return <span className={`rounded-full px-2 py-1 text-xs ${palette[status] || "bg-slate-100 text-slate-700"}`}>{status}</span>;
};
