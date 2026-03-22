export const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-3">
    <h2 className="text-lg font-semibold">{title}</h2>
    {subtitle ? <p className="text-sm text-slate-500">{subtitle}</p> : null}
  </div>
);
