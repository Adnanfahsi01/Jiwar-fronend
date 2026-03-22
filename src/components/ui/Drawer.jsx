export const Drawer = ({ open, children }) => {
  return (
    <aside
      className={`fixed inset-y-0 z-40 w-72 bg-white p-4 shadow-xl transition-transform ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {children}
    </aside>
  );
};
