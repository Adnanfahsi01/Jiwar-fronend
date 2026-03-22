import { useQuery } from "@tanstack/react-query";
import { userApi } from "../api/userApi";

export const useProfile = () => {
  return useQuery({
    queryKey: ["user", "me"],
    queryFn: async () => (await userApi.getMe()).data
  });
};
