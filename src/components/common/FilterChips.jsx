import { cn } from "../../lib/utils";

export const FilterChips = ({ items, active, onChange }) => {
  return (
    <div className="flex gap-2 overflow-auto pb-1">
      {items.map((item) => (
        <button
          key={item.value}
          onClick={() => onChange(item.value)}
          className={cn(
            "whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-medium",
            active === item.value
              ? "border-brand-primary bg-brand-primary text-white"
              : "border-slate-300 bg-white text-slate-700"
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};
