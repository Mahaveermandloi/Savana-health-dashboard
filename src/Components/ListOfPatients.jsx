import React from "react";
import searchIcon from "../assets/search_FILL0_wght300_GRAD0_opsz24.svg";
import elip from "../assets/more_horiz_FILL0_wght300_GRAD0_opsz24.svg";

const ListOfPatients = ({ data }) => {
  console.log("PatientBox data:", data);
  return (
    <div className="flex flex-col bg-[#F6F7F8] rounded-2xl w-full max-w-[367px] h-[1054px] overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 bg-white sticky top-0">
        <h1 className="text-[#072635] text-2xl font-bold">Patients</h1>
        <img src={searchIcon} className="h-5 cursor-pointer" alt="Search" />
      </div>


      {/* Scrollable list */}
      <div className="overflow-y-auto h-full">
        {data && data.length > 0 ? (
          data.map((patient, index) => (
            <>
              <PatientTab key={index} patient={patient} />
            </>
          ))
        ) : (
          <p className="text-center text-gray-500 mt-4">No patients found</p>
        )}
      </div>
    </div>
  );
};

export default ListOfPatients;

const PatientTab = ({ patient }) => {
  return (
    <div
      className="
        flex items-center justify-between
        bg-white px-4 py-3 w-full
        hover:bg-[#E9FDF9] transition
      "
    >
      {/* Left section: Image + Info */}
      <div className="flex items-center space-x-3">
        <img
          src={patient.profile_picture || "https://via.placeholder.com/50"}
          alt={patient.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="text-[#072635] font-semibold text-sm">
            {patient.name}
          </h4>
          <p className="text-gray-500 text-sm">
            {patient.gender}, {patient.age}
          </p>
        </div>
      </div>

      {/* Right section: More icon */}
      <img src={elip} alt="More options" className="w-5 h-5 cursor-pointer" />
    </div>
  );
};
