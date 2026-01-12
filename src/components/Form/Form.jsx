import FormInput from "../Form/FormInput";
import FormRadio from "../Form/FormRadio";
import FormTextarea from "../Form/FormTextarea";
import FormActions from "../Form/FormActions";

function Form() {
  return (
    <form className="bg-white text-[14px]">
      <div className="flex flex-col justify-center p-6 gap-6">
        <FormInput label="ชื่อ" placeholder="กรุณากรอกชื่อของคุณ" />
        <FormInput
          label="อีเมล"
          placeholder="example@email.com"
          type="email"
        />

        <div className="flex flex-col gap-4">
          <label>เลือกหนังที่คุณชอบ</label>
          <FormRadio
            title="Avatar (2009)"
            subtitle="Director: James Cameron"
          />
        </div>

        <FormTextarea
          label="ความคิดเห็นเกี่ยวกับหนัง"
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
        />
      </div>

      <FormActions />
    </form>
  );
}

export default Form;
