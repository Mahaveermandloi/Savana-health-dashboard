import React from "react";
import Layer2 from "../assets/Layer 2.png";
import calendarIcon from "../assets/BirthIcon.svg";
import genderIcon from "../assets/FemaleIcon.svg";
import phoneIcon from "../assets/PhoneIcon.svg";
import insuranceIcon from "../assets/InsuranceIcon.svg";

const PatientBox = () => {
  // ✅ data-driven structure for cleaner code
  const doctorInfo = [
    {
      icon: calendarIcon,
      label: "Date Of Birth",
      value: "August 23, 1996",
    },
    {
      icon: genderIcon,
      label: "Gender",
      value: "Female",
    },
    {
      icon: phoneIcon,
      label: "Contact Info.",
      value: "(415) 555-1234",
    },
    {
      icon: phoneIcon,
      label: "Emergency Contacts",
      value: "(415) 555-5678",
    },
    {
      icon: insuranceIcon,
      label: "Insurance Provider",
      value: "Sunrise Health Assurance",
    },
  ];

  // ✅ reusable sub-component for each info row
  const InfoRow = ({ icon, label, value }) => (
    <div className="flex items-start space-x-4">
      <img src={icon} alt={label} className="w-10 h-10 mt-1" />
      <div>
        <p className="text-gray-400 text-sm">{label}</p>
        <p className="text-[#072635] font-medium text-sm">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="flex w-full max-w-[367px] h-[740px] flex-col items-center bg-white rounded-2xl shadow-sm p-6">
      {/* Profile Image */}
      <img
        src={Layer2}
        alt="Jessica Taylor"
        className="w-[200px] h-[200px] rounded-full object-cover mb-4"
      />

      {/* Name */}
      <h2 className="text-[#072635] text-xl font-semibold mb-8">
        Jessica Taylor
      </h2>

      {/* Info Section */}
      <div className="space-y-6 w-full">
        {doctorInfo.map((item, index) => (
          <InfoRow key={index} {...item} />
        ))}
      </div>

      {/* Button */}
      <button
        className="
          mt-8
          bg-[#01F0D0]
          text-[#072635]
          font-semibold
          text-sm
          rounded-full
          w-[250px]
          h-10
          hover:opacity-90
          transition
        "
      >
        Show All Information
      </button>
    </div>
  );
};

export default PatientBox;
