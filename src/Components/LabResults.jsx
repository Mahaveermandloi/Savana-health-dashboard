import React from "react";
import DownloadIcon from "../assets/download_FILL0_wght300_GRAD0_opsz24 (1).svg"; // ✅ install: npm install lucide-react

const LabResults = () => {
  const results = [
    { name: "Blood Tests" },
    { name: "CT Scans" },
    { name: "Radiology Reports" },
    { name: "X-Rays" },
    { name: "Urine Test" },
    { name: "MRI Scans" },
    { name: "Ultrasound" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 w-[367px] h-[296px] flex flex-col">
      {/* Title */}
      <h2 className="text-[#072635] text-2xl font-bold mb-4">Lab Results</h2>

      {/* Scrollable List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {results.map((item, index) => (
          <div
            key={index}
            className={`flex items-center justify-between px-4 py-3 rounded-lg  hover:bg-[#F6F7F8] transition`}
          >
            <p className="text-[#072635] text-base">{item.name}</p>
            <img src={DownloadIcon} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabResults;
