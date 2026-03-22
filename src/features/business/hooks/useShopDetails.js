import { useQuery } from "@tanstack/react-query";
import { businessApi } from "../api/businessApi";

export const useShopDetails = (shopId) => {
  return useQuery({
    queryKey: ["business", "shop", shopId],
    queryFn: async () => (await businessApi.shopDetails(shopId)).data,
    enabled: Boolean(shopId)
  });
};
