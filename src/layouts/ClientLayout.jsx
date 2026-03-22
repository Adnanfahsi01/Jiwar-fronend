import { Link, NavLink, Outlet } from "react-router-dom";
import { Bell, Heart, Home, Settings, User } from "lucide-react";
import { useTranslation } from "react-i18next";

export const ClientLayout = () => {
  const { t } = useTranslation();
  const links = [
    { to: "/app/home", label: t("navigation.home"), icon: Home },
    { to: "/app/favorites", label: t("navigation.favorites"), icon: Heart },
    { to: "/app/notifications", label: t("navigation.notifications"), icon: Bell },
    { to: "/app/profile", label: t("navigation.profile"), icon: User },
    { to: "/app/settings", label: t("navigation.settings"), icon: Settings }
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/app/home" className="text-lg font-bold text-brand-primary">JIWAR</Link>
          <Link to="/app/reservations" className="text-sm font-medium text-brand-midnight dark:text-white">{t("navigation.reservations")}</Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4">
        <Outlet />
      </main>

      <nav className="fixed inset-x-3 bottom-3 z-50 rounded-3xl border border-slate-200 bg-white/95 p-2 shadow-soft backdrop-blur md:hidden">
        <div className="flex items-center justify-between">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center rounded-2xl px-3 py-2 text-[11px] ${isActive ? "bg-brand-primary text-white" : "text-slate-600"}`
                }
              >
                <Icon className="mb-0.5 h-4 w-4" />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
