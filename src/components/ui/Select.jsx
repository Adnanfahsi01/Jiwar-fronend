import { cn } from "../../lib/utils";

export const Select = ({ className, children, ...props }) => (
  <select
    className={cn(
      "w-full rounded-2xl border border-slate-300 bg-white/90 px-4 py-2.5 text-sm text-slate-900 outline-none ring-brand-primary/20 focus:ring-4",
      className
    )}
    {...props}
  >
    {children}
  </select>
);
