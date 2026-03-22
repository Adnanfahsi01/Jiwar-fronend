import { create } from "zustand";

const prefTheme = localStorage.getItem("jiwar_theme") || "system";
const prefLanguage = localStorage.getItem("jiwar_language") || "fr";
const prefMode = localStorage.getItem("jiwar_mode") || "client";

export const usePreferenceStore = create((set) => ({
  theme: prefTheme,
  language: prefLanguage,
  mode: prefMode,
  setTheme: (theme) => {
    localStorage.setItem("jiwar_theme", theme);
    set({ theme });
  },
  setLanguage: (language) => {
    localStorage.setItem("jiwar_language", language);
    set({ language });
  },
  setMode: (mode) => {
    localStorage.setItem("jiwar_mode", mode);
    set({ mode });
  }
}));
