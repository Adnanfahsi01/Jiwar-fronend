import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "../api/userApi";

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload) => userApi.updateMe(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["user", "me"] })
  });
};
