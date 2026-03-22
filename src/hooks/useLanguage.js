import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { usePreferenceStore } from "../features/user/store/preferenceStore";

export const useLanguage = () => {
  const { i18n } = useTranslation();
  const language = usePreferenceStore((s) => s.language);

  useEffect(() => {
    i18n.changeLanguage(language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [i18n, language]);

  return { language };
};
