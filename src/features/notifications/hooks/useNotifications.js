import { useQuery } from "@tanstack/react-query";
import { notificationApi } from "../api/notificationApi";

export const useNotifications = () => {
  return useQuery({
    queryKey: ["notifications", "my"],
    queryFn: async () => (await notificationApi.my()).data
  });
};
