import { apiClient } from "../../../lib/axios";

export const userApi = {
  getMe: () => apiClient.get("/users/me"),
  updateMe: (payload) => apiClient.patch("/users/me", payload),
  switchMode: (mode) => apiClient.patch("/users/me/mode", { mode }),
  getFavorites: () => apiClient.get("/users/me/favorites"),
  addFavorite: (shopId) => apiClient.post("/users/me/favorites", { shopId }),
  removeFavorite: (shopId) => apiClient.delete(`/users/me/favorites/${shopId}`)
};
