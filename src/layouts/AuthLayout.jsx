import { Outlet } from "react-router-dom";
import { AppLogo } from "../components/common/AppLogo";

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white px-4 py-10 dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-md">
        <div className="mb-8 flex justify-center">
          <AppLogo />
        </div>
        <div className="surface-card p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
