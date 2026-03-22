import { useEffect, useMemo } from "react";
import { usePreferenceStore } from "../features/user/store/preferenceStore";

export const useTheme = () => {
  const theme = usePreferenceStore((s) => s.theme);

  const resolvedTheme = useMemo(() => {
    if (theme !== "system") return theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
  }, [resolvedTheme]);

  return { theme, resolvedTheme };
};
