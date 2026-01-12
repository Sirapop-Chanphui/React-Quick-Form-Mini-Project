function FormRadio({ title, subtitle }) {
  return (
    <div className="flex flex-row gap-3">
      <input type="radio" className="scale-110 mt-1 accent-gray-700" />
      <div className="flex flex-col">
        <span>{title}</span>
        <span className="text-[#737373]">{subtitle}</span>
      </div>
    </div>
  );
}

export default FormRadio;
