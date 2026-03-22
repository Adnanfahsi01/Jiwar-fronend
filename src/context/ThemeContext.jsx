import { createContext, useContext } from "react";
import { usePreferenceStore } from "../features/user/store/preferenceStore";

const ThemeContext = createContext({ theme: "system", setTheme: () => {} });

export const ThemeContextProvider = ({ children }) => {
  const theme = usePreferenceStore((s) => s.theme);
  const setTheme = usePreferenceStore((s) => s.setTheme);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};

export const useThemeContext = () => useContext(ThemeContext);
