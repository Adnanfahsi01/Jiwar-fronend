import { cn } from "../../lib/utils";

import { forwardRef } from "react";

export const Input = forwardRef(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-2xl border border-slate-300 bg-white/90 px-4 py-2.5 text-sm text-slate-900 outline-none ring-brand-primary/20 placeholder:text-slate-500 focus:ring-4",
        className
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";
