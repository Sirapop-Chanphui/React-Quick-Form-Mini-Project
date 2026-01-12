import { RefreshCcw, Send } from "lucide-react";
import IconButton from "./IconButton";

function FormActions({ onReset, onSubmit }) {
  return (
    <div className="flex justify-between border-t border-gray-300 py-4 px-6">
      <IconButton
        icon={RefreshCcw}
        label="รีเซ็ต"
        style="outline"
        onClick={onReset}
      />

      <IconButton
        icon={Send}
        label="ส่งแบบสำรวจ"
        style="primary"
        onClick={onSubmit}
      />
    </div>
  );
}

export default FormActions;
