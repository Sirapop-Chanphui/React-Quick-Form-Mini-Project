import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";
import FormActions from "./FormActions";
import MovieList from "./MovieList";

function SurveyForm({ formData, errors, movies, onChange, onSubmit, onReset }) {
  return (
    <form className="bg-white text-[12px]" onSubmit={onSubmit}>
      <div className="flex flex-col justify-center p-6 gap-6">
        <FormInput
          label="ชื่อ"
          placeholder="กรุณากรอกชื่อของคุณ"
          value={formData.name}
          onChange={(v) => onChange("name", v)}
          error={errors.name}
        />

        <FormInput
          label="อีเมล"
          type="email"
          placeholder="example@email.com"
          value={formData.email}
          onChange={(v) => onChange("email", v)}
          error={errors.email}
        />

        <MovieList
          movies={movies}
          selectedMovie={formData.title}
          onSelect={(v) => onChange("title", v)}
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

        <FormTextarea
          label="ความคิดเห็น"
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          value={formData.comment}
          onChange={(v) => onChange("comment", v)}
        />
      </div>

      <FormActions submitText="ส่งแบบสำรวจ" onSubmit={onSubmit} onReset={onReset} />
    </form>
  );
}

export default SurveyForm;
