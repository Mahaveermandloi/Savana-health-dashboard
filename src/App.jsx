// import React, { useEffect, useState } from "react";
// import "./index.css";
// import Header from "./Components/Header";
// import ListOfPatients from "./Components/ListOfPatients";
// import PatientBox from "./Components/PatientBox";
// import DiagnosticList from "./Components/DiagnosticList";
// import LabResults from "./Components/LabResults";
// import DiagnosticHistory from "./Components/DiagnosticHistory";import axios from "axios";

// const App = () => {
//   const [patientData, setPatientData] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchPatientData = async () => {
//       try {
//         // Create Basic Auth header dynamically (not hardcoded)
//         const username = "coalition";
//         const password = "skills-test";
//         const authKey = btoa(`${username}:${password}`);

//         const response = await axios.get(
//           "https://fedskillstest.coalitiontechnologies.workers.dev",
//           {
//             headers: {
//               Authorization: `Basic ${authKey}`,
//             },
//           }
//         );

//         // Extract the JSON data from the Axios response
//         const data = response.data;

//         console.log("Fetched patient data:", data);


//         setPatientData(data);
//       } catch (error) {
//         console.error("Error fetching patient data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPatientData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-[#F9FAFB]">
//         <h2 className="text-gray-600 text-lg">Loading patient data...</h2>
//       </div>
//     );
//   }

//   if (!patientData) {
//     return (
//       <div className="flex justify-center items-center min-h-screen bg-[#F9FAFB]">
//         <h2 className="text-red-500 text-lg">No patient data found</h2>
//       </div>
//     );
//   }

//   return (
//     <div className="p-4 bg-[#F9FAFB] min-h-screen font-sans">
//       {/* Header */}
//       <Header />

//       <div className="flex flex-wrap lg:flex-nowrap gap-6 mt-6 justify-center">
//         {/* Patient Info */}
//         <div
//           className="bg-white shadow-sm rounded-2xl"
//           style={{ width: "367px", minHeight: "1054px" }}
//         >
//           <ListOfPatients data={patientData} />
//         </div>

//         {/* Center Column */}
//         <div className="flex flex-col gap-6">
//           <div
//             className="bg-white rounded-2xl shadow-sm"
//             style={{ width: "766px", height: "673px" }}
//           >
//             <DiagnosticHistory data={patientData.diagnosis_history} />
//           </div>

//           <div
//             className="bg-white rounded-2xl shadow-sm"
//             style={{ width: "766px", height: "349px" }}
//           >
//             <DiagnosticList data={patientData.diagnostic_list} />
//           </div>
//         </div>

//         {/* Doctor and Lab Info */}
//         <div className="flex flex-col gap-6">
//           <div
//             className="bg-white rounded-2xl shadow-sm"
//             style={{ width: "367px", height: "740px" }}
//           >
//             <PatientBox data={patientData} />
//           </div>

//           <div
//             className="bg-white rounded-2xl shadow-sm"
//             style={{ width: "367px", height: "296px" }}
//           >
//             <LabResults data={patientData.lab_results} />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;




import React, { useEffect, useState } from "react";
import "./index.css";
import Header from "./Components/Header";
import ListOfPatients from "./Components/ListOfPatients";
import PatientBox from "./Components/PatientBox";
import DiagnosticList from "./Components/DiagnosticList";
import LabResults from "./Components/LabResults";
import DiagnosticHistory from "./Components/DiagnosticHistory";
import axios from "axios";

const App = () => {
  const [patientData, setPatientData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatientData = async () => {
      try {
        const username = "coalition";
        const password = "skills-test";
        const authKey = btoa(`${username}:${password}`);

        const response = await axios.get(
          "https://fedskillstest.coalitiontechnologies.workers.dev",
          {
            headers: {
              Authorization: `Basic ${authKey}`,
            },
          }
        );

        const data = response.data;
        console.log("Fetched patient data:", data);
        setPatientData(data);
      } catch (error) {
        console.error("Error fetching patient data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatientData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#F9FAFB]">
        <h2 className="text-gray-600 text-lg">Loading patient data...</h2>
      </div>
    );
  }

  if (!patientData || patientData.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#F9FAFB]">
        <h2 className="text-red-500 text-lg">No patient data found</h2>
      </div>
    );
  }

  // ✅ Extract Jessica Taylor’s record
  const jessica = patientData.find(
    (patient) => patient.name === "Jessica Taylor"
  );

  return (
    <div className="p-4 bg-[#F9FAFB] min-h-screen font-sans">
      {/* Header */}
      <Header />

      <div className="flex flex-wrap lg:flex-nowrap gap-6 mt-6 justify-center">
        {/* Patient Info */}
        <div
          className="bg-white shadow-sm rounded-2xl"
          style={{ width: "367px", minHeight: "1054px" }}
        >
          <ListOfPatients data={patientData} />
        </div>

        {/* Center Column */}
        <div className="flex flex-col gap-6">
          <div
            className="bg-white rounded-2xl shadow-sm"
            style={{ width: "766px", height: "673px" }}
          >
            <DiagnosticHistory data={jessica?.diagnosis_history || []} />
          </div>

          <div
            className="bg-white rounded-2xl shadow-sm"
            style={{ width: "766px", height: "349px" }}
          >
            <DiagnosticList data={jessica?.diagnostic_list || []} />
          </div>
        </div>

        {/* Doctor and Lab Info */}
        <div className="flex flex-col gap-6">
          <div
            className="bg-white rounded-2xl shadow-sm"
            style={{ width: "367px", height: "740px" }}
          >
            {/* ✅ Only pass Jessica Taylor to PatientBox */}
            <PatientBox data={jessica ? [jessica] : []} />
          </div>

          <div
            className="bg-white rounded-2xl shadow-sm"
            style={{ width: "367px", height: "296px" }}
          >
            <LabResults data={jessica?.lab_results || []} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
