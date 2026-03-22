import { create } from "zustand";

const getInitialToken = () => localStorage.getItem("jiwar_access_token") || "";

export const useAuthStore = create((set) => ({
  accessToken: getInitialToken(),
  user: null,
  isAuthenticated: Boolean(getInitialToken()),
  setSession: ({ accessToken, user }) => {
    if (accessToken) {
      localStorage.setItem("jiwar_access_token", accessToken);
    }
    set({ accessToken, user, isAuthenticated: Boolean(accessToken) });
  },
  setUser: (user) => set({ user }),
  clearSession: () => {
    localStorage.removeItem("jiwar_access_token");
    set({ accessToken: "", user: null, isAuthenticated: false });
  }
}));
