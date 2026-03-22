import { useTranslation } from "react-i18next";
import { THEMES } from "../../constants/themes";
import { usePreferenceStore } from "../../features/user/store/preferenceStore";
import { Select } from "./Select";

export const ThemeToggle = () => {
  const { t } = useTranslation();
  const theme = usePreferenceStore((s) => s.theme);
  const setTheme = usePreferenceStore((s) => s.setTheme);

  return (
    <Select value={theme} onChange={(e) => setTheme(e.target.value)}>
      {THEMES.map((item) => (
        <option key={item} value={item}>
          {t(`theme.${item}`)}
        </option>
      ))}
    </Select>
  );
};
