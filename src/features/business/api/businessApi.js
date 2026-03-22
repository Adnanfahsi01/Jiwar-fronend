import { apiClient } from "../../../lib/axios";

export const businessApi = {
  createShop: (payload) => apiClient.post("/business/shops", payload),
  shopDetails: (shopId) => apiClient.get(`/business/shops/${shopId}`),
  updateShop: (shopId, payload) => apiClient.patch(`/business/shops/${shopId}`, payload),
  inviteMember: (shopId, payload) => apiClient.post(`/business/shops/${shopId}/members/invite`, payload),
  joinShop: (shopId, payload) => apiClient.post(`/business/shops/${shopId}/members/join`, payload),
  membersRole: (shopId, memberId, payload) => apiClient.patch(`/business/shops/${shopId}/members/${memberId}/role`, payload),
  removeMember: (shopId, memberId) => apiClient.delete(`/business/shops/${shopId}/members/${memberId}`),
  getStaff: (shopId) => apiClient.get(`/business/shops/${shopId}/staff`),
  updateStaffProfile: (shopId, staffId, payload) => apiClient.patch(`/business/shops/${shopId}/staff/${staffId}/profile`, payload),
  updateAvailability: (shopId, staffId, payload) => apiClient.put(`/business/shops/${shopId}/staff/${staffId}/availability`, payload),
  nearby: ({ lat, lng, radiusKm }) => apiClient.get(`/business/search/nearby?lat=${lat}&lng=${lng}&radiusKm=${radiusKm}`)
};
