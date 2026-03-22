import { apiClient } from "../../../lib/axios";

export const reservationApi = {
  create: (payload) => apiClient.post("/reservations/reservations", payload),
  detail: (id) => apiClient.get(`/reservations/reservations/${id}`),
  my: () => apiClient.get("/reservations/reservations/my"),
  shopReservations: (shopId) => apiClient.get(`/reservations/reservations/shop/${shopId}`),
  confirm: (id) => apiClient.patch(`/reservations/reservations/${id}/confirm`),
  cancel: (id) => apiClient.patch(`/reservations/reservations/${id}/cancel`),
  complete: (id) => apiClient.patch(`/reservations/reservations/${id}/complete`),
  agenda: (staffId) => apiClient.get(`/reservations/staff/${staffId}/agenda`)
};
