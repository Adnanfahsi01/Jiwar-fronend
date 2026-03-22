import { cn } from "../../lib/utils";

export const Tabs = ({ tabs, active, onChange }) => (
  <div className="inline-flex rounded-2xl bg-slate-100 p-1">
    {tabs.map((tab) => (
      <button
        key={tab.value}
        onClick={() => onChange(tab.value)}
        className={cn(
          "rounded-xl px-3 py-1.5 text-sm font-medium",
          active === tab.value ? "bg-white text-brand-primary shadow" : "text-slate-600"
        )}
      >
        {tab.label}
      </button>
    ))}
  </div>
);
