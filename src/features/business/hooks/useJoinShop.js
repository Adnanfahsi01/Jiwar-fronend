import { useMutation } from "@tanstack/react-query";
import { businessApi } from "../api/businessApi";

export const useJoinShop = () => {
  return useMutation({
    mutationFn: ({ shopId, payload }) => businessApi.joinShop(shopId, payload)
  });
};
