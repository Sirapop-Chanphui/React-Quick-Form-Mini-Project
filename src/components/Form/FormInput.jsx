function FormInput({ label, placeholder, type = "text" }) {
  return (
    <div className="flex flex-col gap-1">
      <label>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="border border-gray-200 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 "
      />
    </div>
  );
}

export default FormInput;
