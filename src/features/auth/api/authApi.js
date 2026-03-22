import { apiClient } from "../../../lib/axios";

export const authApi = {
  signup: (payload) => apiClient.post("/auth/signup", payload),
  login: (payload) => apiClient.post("/auth/login", payload),
  logout: () => apiClient.post("/auth/logout"),
  forgotPassword: (payload) => apiClient.post("/auth/forgot-password", payload),
  resetPassword: (payload) => apiClient.post("/auth/reset-password", payload),
  me: () => apiClient.get("/auth/me")
};
