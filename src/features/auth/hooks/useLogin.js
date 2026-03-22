import { useMutation } from "@tanstack/react-query";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../store/authStore";

export const useLogin = () => {
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    mutationFn: (payload) => authApi.login(payload),
    onSuccess: ({ data }) => {
      setSession({ accessToken: data?.accessToken || "", user: data?.user || null });
    }
  });
};
