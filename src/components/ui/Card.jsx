import { cn } from "../../lib/utils";

export const Card = ({ className, children }) => (
  <div className={cn("surface-card p-4", className)}>{children}</div>
);
