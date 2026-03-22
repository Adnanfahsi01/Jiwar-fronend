import { useMutation } from "@tanstack/react-query";
import { businessApi } from "../api/businessApi";

export const useStaffAvailability = () => {
  return useMutation({
    mutationFn: ({ shopId, staffId, payload }) => businessApi.updateAvailability(shopId, staffId, payload)
  });
};
