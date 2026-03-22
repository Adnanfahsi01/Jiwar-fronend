import { useQuery } from "@tanstack/react-query";
import { businessApi } from "../api/businessApi";

export const useShopMembers = (shopId) => {
  return useQuery({
    queryKey: ["business", "staff", shopId],
    queryFn: async () => (await businessApi.getStaff(shopId)).data,
    enabled: Boolean(shopId)
  });
};
