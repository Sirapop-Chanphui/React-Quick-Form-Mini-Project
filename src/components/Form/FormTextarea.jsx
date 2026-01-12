function FormTextarea({ label, placeholder }) {
  return (
    <div className="flex flex-col pt-6 gap-2">
      <label >{label}</label>
      <textarea
        placeholder={placeholder}
        className="border border-gray-200 rounded-md px-3 py-2 min-h-24 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2"
      />
    </div>
  );
}

export default FormTextarea;
