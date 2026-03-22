import { useMutation } from "@tanstack/react-query";
import { userApi } from "../api/userApi";
import { usePreferenceStore } from "../store/preferenceStore";

export const useSwitchMode = () => {
  const setMode = usePreferenceStore((s) => s.setMode);
  return useMutation({
    mutationFn: (mode) => userApi.switchMode(mode),
    onSuccess: (_, mode) => setMode(mode)
  });
};
