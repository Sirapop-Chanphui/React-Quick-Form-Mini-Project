function FormInput({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-row gap-1 caret-transparent">
        <label>{label}</label>
        <span className="text-red-500"> *</span>
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1 
            ${
              error
                ? "border border-red-500 focus:ring-red-500"
                : "border border-gray-200 focus:ring-gray-600"
            }`}
      />
      {error && <span className="text-red-500 text-xs pt-1">{error}</span>}
    </div>
  );
}

export default FormInput;
