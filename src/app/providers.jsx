import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "../lib/queryClient";
import { useTheme } from "../hooks/useTheme";
import { useLanguage } from "../hooks/useLanguage";

const RuntimePreferences = ({ children }) => {
  useTheme();
  useLanguage();
  return children;
};

export const AppProviders = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <RuntimePreferences>{children}</RuntimePreferences>
    </QueryClientProvider>
  );
};
