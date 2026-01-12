function FormRadio({ value, title, director, year, checked, onChange }) {
  return (
    <label className="flex px-3 py-2 gap-3 cursor-pointer rounded-md hover:bg-slate-100">
      <input
        type="radio"
        name="favoriteMovie"
        value={value}
        checked={checked}
        onChange={(e) => onChange(e.target.value)}
        className="scale-110 mt-1 accent-gray-800"
      />
      <div className="flex flex-col">
        <span>
          {title} ({year})
        </span>
        <span className="text-[#737373]">Director: {director}</span>
      </div>
    </label>
  );
}

export default FormRadio;
