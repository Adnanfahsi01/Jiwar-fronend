import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ThemeToggle } from "../../../components/ui/ThemeToggle";
import { LanguageSwitcher } from "../../../components/ui/LanguageSwitcher";
import { Button } from "../../../components/ui/Button";
import { useAuthStore } from "../../auth/store/authStore";

export default function SettingsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const clearSession = useAuthStore((s) => s.clearSession);

  return (
    <div className="space-y-4">
      <div className="surface-card p-5">
        <p className="mb-2 text-sm font-semibold">{t("user:theme")}</p>
        <ThemeToggle />
      </div>
      <div className="surface-card p-5">
        <p className="mb-2 text-sm font-semibold">{t("user:language")}</p>
        <LanguageSwitcher />
      </div>
      <div className="surface-card p-5">
        <p className="text-sm text-slate-500">{t("user:version", { value: "1.0.0" })}</p>
      </div>
      <Button
        variant="ghost"
        onClick={() => {
          clearSession();
          navigate("/login");
        }}
      >
        {t("actions.logout")}
      </Button>
    </div>
  );
}
