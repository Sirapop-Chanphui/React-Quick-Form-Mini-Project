export const validateEmail = (email) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  export const validateForm = (formData) => {
    const errors = {};
    if (!formData.name) errors.name = "โปรดใส่ชื่อของคุณ";
    if (!formData.email) errors.email = "โปรดใส่อีเมลของคุณ";
    else if (!validateEmail(formData.email)) errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    if (!formData.title) errors.title = "กรุณาเลือกหนังที่คุณชอบ";
    return errors;
  };