import { useState } from "react";
import Form from "./Form";
import SubmitResult from "../SubmitResult/SubmitResult";
import { movies } from "../../constants/movies";
import { validateForm } from "../../utils/validators";

function FormContainer() {
  const initialFormData = { name: "", email: "", title: "", comment: "" };
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (field, value) => setFormData({ ...formData, [field]: value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setSubmittedData(formData);
      setFormData(initialFormData);
      setErrors({});
    }
  };

  const handleReset = () => setSubmittedData(null);

  return submittedData ? (
    <SubmitResult data={submittedData} onReset={handleReset} />
  ) : (
    <Form
      formData={formData}
      errors={errors}
      movies={movies}
      onChange={handleChange}
      onSubmit={handleSubmit}
      onReset={() => { setFormData(initialFormData); setErrors({}); }}
    />
  );
}

export default FormContainer;
