import { useQuery } from "@tanstack/react-query";
import { businessApi } from "../api/businessApi";

export const useNearbyShops = ({ lat, lng, radiusKm }) => {
  return useQuery({
    queryKey: ["business", "nearby", lat, lng, radiusKm],
    queryFn: async () => (await businessApi.nearby({ lat, lng, radiusKm })).data,
    enabled: Number.isFinite(lat) && Number.isFinite(lng)
  });
};
