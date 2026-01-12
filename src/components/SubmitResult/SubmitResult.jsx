import { CircleCheckBig, RefreshCw } from "lucide-react";

function SubmitResult({ data, onReset }) {
  const rows = [
    { label: "ชื่อ", key: "name" },
    { label: "อีเมล", key: "email" },
    { label: "ภาพยนตร์ที่เลือก", key: "title", className: "text-purple-600" },
  ];

  const Row = ({ label, value, className }) => (
    <div className="flex">
      <span className="w-1/3 text-gray-500">{label}:</span>
      <span className={className}>{value}</span>
    </div>
  );

  return (
    <div className="text-[12px] p-6 flex flex-col gap-4 bg-white">
      <div className="flex flex-col p-3 gap-4 bg-green-50 border border-green-200 rounded-md">
        <div className="flex flex-row gap-2">
          <CircleCheckBig className="h-4 w-4 text-green-600" />
          <h2 className="text-sm text-green-800">ส่งแบบสำรวจสำเร็จ!</h2>
        </div>

        <div className="flex flex-col gap-2 text-black">
          {rows.map((row) => (
            <Row
              key={row.key}
              label={row.label}
              value={data[row.key]}
              className={row.className}
            />
          ))}

          {data.comment && (
            <div className="flex flex-col py-3 gap-3 border-t border-gray-200">
              <span className="text-gray-500">ความคิดเห็น:</span>
              <span className="bg-gray-50 rounded-md p-3">{data.comment}</span>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={onReset}
        className="flex flex-row justify-center mt-4 px-4 py-2 gap-2 bg-black text-white rounded-md hover:bg-blue-700 transition-colors hover:cursor-pointer"
      >
        <RefreshCw className="h-4 w-4" />
        <span>ทำแบบสำรวจใหม่</span>
      </button>
    </div>
  );
}

export default SubmitResult;
