function FormTextarea({ label, value, onChange, placeholder }) {
  return (
    <div className="flex flex-col  gap-2">
      <label className="caret-transparent">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border border-gray-200 rounded-md px-3 py-2 min-h-24 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2"
      />
    </div>
  );
}

export default FormTextarea;
