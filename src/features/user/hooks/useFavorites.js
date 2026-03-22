import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userApi } from "../api/userApi";

export const useFavorites = () => {
  return useQuery({
    queryKey: ["user", "favorites"],
    queryFn: async () => (await userApi.getFavorites()).data
  });
};

export const useToggleFavorite = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ shopId, active }) => {
      if (active) return userApi.removeFavorite(shopId);
      return userApi.addFavorite(shopId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["user", "favorites"] })
  });
};
