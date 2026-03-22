import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reservationApi } from "../api/reservationApi";

export const useCreateReservation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload) => reservationApi.create(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reservations", "my"] })
  });
};
