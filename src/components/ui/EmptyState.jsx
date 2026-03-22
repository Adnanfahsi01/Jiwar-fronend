export const EmptyState = ({ title, description }) => {
  return (
    <div className="surface-card p-6 text-center">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
};
