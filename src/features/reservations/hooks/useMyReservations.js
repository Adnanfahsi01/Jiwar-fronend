import { useQuery } from "@tanstack/react-query";
import { reservationApi } from "../api/reservationApi";

export const useMyReservations = () => {
  return useQuery({
    queryKey: ["reservations", "my"],
    queryFn: async () => (await reservationApi.my()).data
  });
};
