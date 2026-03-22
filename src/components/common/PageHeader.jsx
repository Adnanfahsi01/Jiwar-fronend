export const PageHeader = ({ title, subtitle, right }) => (
  <header className="mb-4 flex items-start justify-between gap-3">
    <div>
      <h1 className="text-2xl font-bold">{title}</h1>
      {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
    </div>
    {right}
  </header>
);
