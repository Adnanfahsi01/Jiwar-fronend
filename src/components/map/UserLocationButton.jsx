import { LocateFixed } from "lucide-react";

export const UserLocationButton = ({ onClick }) => (
  <button
    onClick={onClick}
    className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-brand-midnight shadow-soft"
  >
    <LocateFixed className="h-5 w-5" />
  </button>
);
