import { RefreshCcw, Send } from "lucide-react";
import IconButton from "./IconButton";

function FormActions() {
  return (
    <div className="flex justify-between border-t border-gray-300 py-4 px-6">
      <IconButton icon={RefreshCcw} label="รีเซ็ต" variant="outline" />

      <IconButton icon={Send} label="ส่งแบบสำรวจ" variant="primary" />
    </div>
  );
}

export default FormActions;
