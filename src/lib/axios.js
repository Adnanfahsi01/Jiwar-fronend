import axios from "axios";
import { useAuthStore } from "../features/auth/store/authStore";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      useAuthStore.getState().clearSession();
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }

    if (status === 409) {
      error.userMessage = "Selected slot is no longer available. Please choose another time or staff member.";
    }

    if (status === 403) {
      error.userMessage = "You do not have permission for this action.";
    }

    if (status === 404) {
      error.userMessage = "Requested resource was not found.";
    }

    if (status >= 500) {
      error.userMessage = "Server issue. Please retry in a few seconds.";
    }

    return Promise.reject(error);
  }
);
