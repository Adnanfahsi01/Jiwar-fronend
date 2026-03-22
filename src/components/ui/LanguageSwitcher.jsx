import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../../constants/languages";
import { usePreferenceStore } from "../../features/user/store/preferenceStore";
import { Select } from "./Select";

export const LanguageSwitcher = () => {
  const { t } = useTranslation();
  const language = usePreferenceStore((s) => s.language);
  const setLanguage = usePreferenceStore((s) => s.setLanguage);

  return (
    <Select value={language} onChange={(e) => setLanguage(e.target.value)}>
      {LANGUAGES.map((item) => (
        <option key={item.value} value={item.value}>
          {t(item.labelKey)}
        </option>
      ))}
    </Select>
  );
};
