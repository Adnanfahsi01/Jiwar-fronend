import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationApi } from "../api/notificationApi";

export const useReadNotifications = () => {
  const qc = useQueryClient();

  const options = {
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications", "my"] })
  };

  return {
    readOne: useMutation({ mutationFn: notificationApi.read, ...options }),
    readAll: useMutation({ mutationFn: notificationApi.readAll, ...options })
  };
};
