function IconButton({ icon: Icon, label, style = "primary", onClick }) {
  const base =
    "flex items-center gap-1 rounded-md px-4 py-2 text-sm transition hover:cursor-pointer";

  const styles =
    style === "primary"
      ? "bg-indigo-600 text-white hover:bg-indigo-700"
      : "border border-gray-300 text-gray-700 hover:bg-gray-100";

  return (
    <button type="button" className={`${base} ${styles}`} onClick={onClick}>
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}

export default IconButton;
