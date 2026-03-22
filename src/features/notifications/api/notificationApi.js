import { apiClient } from "../../../lib/axios";

export const notificationApi = {
  my: () => apiClient.get("/notifications/notifications/my"),
  read: (id) => apiClient.patch(`/notifications/notifications/${id}/read`),
  readAll: () => apiClient.patch("/notifications/notifications/read-all")
};
