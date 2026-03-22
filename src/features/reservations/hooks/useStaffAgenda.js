import { useQuery } from "@tanstack/react-query";
import { reservationApi } from "../api/reservationApi";

export const useStaffAgenda = (staffId) => {
  return useQuery({
    queryKey: ["reservations", "agenda", staffId],
    queryFn: async () => (await reservationApi.agenda(staffId)).data,
    enabled: Boolean(staffId)
  });
};
