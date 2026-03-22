import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reservationApi } from "../api/reservationApi";

export const useReservationActions = () => {
  const qc = useQueryClient();

  const options = {
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reservations"] })
  };

  return {
    confirmReservation: useMutation({ mutationFn: reservationApi.confirm, ...options }),
    cancelReservation: useMutation({ mutationFn: reservationApi.cancel, ...options }),
    completeReservation: useMutation({ mutationFn: reservationApi.complete, ...options })
  };
};
