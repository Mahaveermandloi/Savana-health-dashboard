import React from "react";

const DiagnosticList = () => {
  const data = [
    {
      problem: "Hypertension",
      description: "Chronic high blood pressure",
      status: "Under Observation",
    },
    {
      problem: "Type 2 Diabetes",
      description: "Insulin resistance and elevated blood sugar",
      status: "Cured",
    },
    {
      problem: "Asthma",
      description: "Recurrent episodes of bronchial constriction",
      status: "Inactive",
    },
    {
      problem: "Osteoarthritis",
      description: "Degenerative joint disease",
      status: "Active",
    },
    {
      problem: "Migraine",
      description: "Recurrent headache disorder",
      status: "Under Observation",
    },
    {
      problem: "Anemia",
      description: "Low red blood cell count",
      status: "Cured",
    },
    {
      problem: "Thyroid Disorder",
      description: "Hormonal imbalance due to thyroid gland",
      status: "Active",
    },
  ];

  return (
 

    <div className="bg-white rounded-2xl p-6 shadow-sm w-full max-w-[766px] overflow-hidden">
      <h2 className="text-[#072635] text-2xl font-bold mb-4">
        Diagnostic List
      </h2>

      {/* Scrollable Section */}
      <div className="overflow-y-scroll max-h-[250px]">
        <table className="w-full text-left border-separate border-spacing-y-1">
          <thead className="bg-gray-100 sticky top-0 rounded-full z-10">
            <tr className="text-gray-800">
              <th className="py-3 px-4 font-semibold rounded-l-full">
                Problem/Diagnosis
              </th>
              <th className="py-3 px-4 font-semibold">Description</th>
              <th className="py-3 px-4 font-semibold rounded-r-full">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="border-b text-gray-700">
                <td className="py-3 px-4">{item.problem}</td>
                <td className="py-3 px-4">{item.description}</td>
                <td className="py-3 px-4">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticList;
