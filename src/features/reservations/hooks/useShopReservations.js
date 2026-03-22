import { useQuery } from "@tanstack/react-query";
import { reservationApi } from "../api/reservationApi";

export const useShopReservations = (shopId) => {
  return useQuery({
    queryKey: ["reservations", "shop", shopId],
    queryFn: async () => (await reservationApi.shopReservations(shopId)).data,
    enabled: Boolean(shopId)
  });
};
