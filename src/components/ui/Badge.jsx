import { cn } from "../../lib/utils";

export const Badge = ({ className, children }) => {
  return (
    <span className={cn("inline-flex rounded-full bg-brand-gold/20 px-3 py-1 text-xs font-semibold text-amber-800", className)}>
      {children}
    </span>
  );
};
