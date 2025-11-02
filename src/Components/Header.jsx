import logo from "../assets/logo.png";
import patientIcon from "../assets/group_FILL0_wght300_GRAD0_opsz24.svg";
import homeIcon from "../assets/home_FILL0_wght300_GRAD0_opsz24.svg";
import calendarIcon from "../assets/calendar_today_FILL0_wght300_GRAD0_opsz24.svg";
import chatIcon from "../assets/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg";
import creditCard from "../assets/credit_card_FILL0_wght300_GRAD0_opsz24.svg";
import settingsIcon from "../assets/settings_FILL0_wght300_GRAD0_opsz24.svg";
import moreIcon from "../assets/more_vert_FILL0_wght300_GRAD0_opsz24.svg";
import doctorAvatar from "../assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc@2x.png";

const Header = () => {
  return (
    <div className="w-full flex justify-center">
      <header
        className="
      flex items-center justify-between
      bg-white rounded-[70px]
      w-full  mx-auto
      h-[72px] opacity-100
      px-8 py-4 my-[18px]
      shadow-sm
      overflow-hidden
    "
      >
        {/* Left Section - Logo */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Tech.Care Logo" className="h-10" />
        </div>

        {/* Center Section - Navigation */}
        <nav>
          <ul className="flex space-x-6 text-gray-700 font-medium">
            <li className="flex items-center space-x-2 cursor-pointer hover:text-[#01F0D0] px-4 py-2 rounded-[41px] transition">
              <img src={homeIcon} alt="Overview" className="w-5 h-5" />
              <span>Overview</span>
            </li>

            <li
              className="
                flex items-center justify-center space-x-2
                w-[122px] h-[41px]
                bg-[#01F0D0]
                rounded-[41px]
                text-[#072635]
                font-semibold
                cursor-pointer
                transition
              "
            >
              <img src={patientIcon} alt="Patients" className="w-5 h-5" />
              <span>Patients</span>
            </li>

            <li className="flex items-center space-x-2 cursor-pointer hover:text-[#01F0D0] px-4 py-2 rounded-[41px] transition">
              <img src={calendarIcon} alt="Schedule" className="w-5 h-5" />
              <span>Schedule</span>
            </li>

            <li className="flex items-center space-x-2 cursor-pointer hover:text-[#01F0D0] px-4 py-2 rounded-[41px] transition">
              <img src={chatIcon} alt="Message" className="w-5 h-5" />
              <span>Message</span>
            </li>

            <li className="flex items-center space-x-2 cursor-pointer hover:text-[#01F0D0] px-4 py-2 rounded-[41px] transition">
              <img src={creditCard} alt="Transactions" className="w-5 h-5" />
              <span>Transactions</span>
            </li>
          </ul>
        </nav>

        {/* Right Section - Doctor Info */}
        <div
          className="
            flex items-center justify-between
            bg-white 
            rounded-full
            w-[270px] h-[52px]
            px-4
          "
        >
          {/* Doctor Info */}
          <div className="flex items-center space-x-3">
            <img
              src={doctorAvatar}
              alt="Dr. Jose Simmons"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h4 className="text-[#072635] font-semibold text-sm">
                Dr. Jose Simmons
              </h4>
              <span className="text-gray-500 text-xs">
                General Practitioner
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="border-l border-gray-200 h-8 mx-2"></div>

          {/* Icons */}
          <div className="flex items-center space-x-3">
            <img
              src={settingsIcon}
              alt="Settings"
              className="w-5 h-5 cursor-pointer"
            />
            <img src={moreIcon} alt="More" className="w-5 h-5 cursor-pointer" />
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
