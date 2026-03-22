import { cn } from "../../lib/utils";

const variants = {
  primary: "bg-brand-primary text-white hover:opacity-95",
  secondary: "bg-brand-midnight text-white hover:opacity-95",
  ghost: "bg-transparent border border-slate-300 text-slate-700 hover:bg-slate-100"
};

export const Button = ({ className, variant = "primary", ...props }) => {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
