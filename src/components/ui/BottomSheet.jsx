export const BottomSheet = ({ open, children }) => {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[900] max-h-[72vh] rounded-t-3xl border border-slate-200/70 bg-white/95 p-4 shadow-2xl backdrop-blur transition-all duration-300 ease-out dark:border-slate-700 dark:bg-slate-900/95 ${
        open ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-slate-300" />
      {children}
    </div>
  );
};
