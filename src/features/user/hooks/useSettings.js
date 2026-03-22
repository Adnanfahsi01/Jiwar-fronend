import { usePreferenceStore } from "../store/preferenceStore";

export const useSettings = () => {
  const { theme, language, mode, setTheme, setLanguage, setMode } = usePreferenceStore();
  return { theme, language, mode, setTheme, setLanguage, setMode };
};
