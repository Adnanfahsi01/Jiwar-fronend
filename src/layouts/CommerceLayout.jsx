import { Outlet } from "react-router-dom";

export const CommerceLayout = () => (
  <div className="min-h-screen bg-slate-50 p-4 dark:bg-slate-950">
    <div className="mx-auto max-w-6xl">
      <h1 className="mb-4 text-2xl font-bold">Commerce Console</h1>
      <Outlet />
    </div>
  </div>
);
