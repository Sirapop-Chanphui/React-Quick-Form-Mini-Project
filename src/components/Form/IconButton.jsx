function IconButton({ icon: Icon, label, variant = "outline", ...props }) {
  const base =
    "flex items-center gap-1 rounded-md px-4 py-2 text-sm transition";

  const variants = {
    outline:
      "border border-gray-300 hover:bg-gray-100 active:bg-gray-200 text-gray-700",
    primary: "bg-linear-to-r from-purple-700 to-indigo-600 text-white",
  };

  return (
    <button type="button" className={`${base} ${variants[variant]}`} {...props}>
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}

export default IconButton;
