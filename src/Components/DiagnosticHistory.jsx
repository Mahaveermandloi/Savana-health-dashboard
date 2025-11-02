import React from "react";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

import respiratoryRate from "../assets/respiratory rate.svg";
import temperatureIcon from "../assets/temperature.svg";
import heartIcon from "../assets/HeartBPM.svg";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const DiagnosticHistory = () => {
  // Data for the Line Chart
  const data = {
    labels: [
      "Oct, 2023",
      "Nov, 2023",
      "Dec, 2023",
      "Jan, 2024",
      "Feb, 2024",
      "Mar, 2024",
    ],
    datasets: [
      {
        label: "Systolic",
        data: [120, 118, 160, 110, 150, 160],
        borderColor: "#E879F9", // pink
        backgroundColor: "#E879F9",
        pointBackgroundColor: "#E879F9",
        pointBorderColor: "#fff",
        tension: 0.4, // smooth curve
        fill: false,
      },
      {
        label: "Diastolic",
        data: [100, 60, 100, 80, 70, 78],
        borderColor: "#8B5CF6", // purple
        backgroundColor: "#8B5CF6",
        pointBackgroundColor: "#8B5CF6",
        pointBorderColor: "#fff",
        tension: 0.4,
        fill: false,
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          boxHeight: 8,
        },
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#111",
        bodyColor: "#333",
        borderColor: "#ddd",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: true,
          drawBorder: false,
        },
        ticks: {
          color: "#6B7280",
        },
      },
      y: {
        grid: {
          color: "#E5E7EB",
          drawBorder: false,
        },
        ticks: {
          color: "#6B7280",
          stepSize: 20,
        },
        min: 60,
        max: 180,
      },
    },
  };

  return (
    <div className=" rounded-2xl bg-white  ">
      <div className="flex justify-between items-center px-4 py-3   sticky ">
        <h2 className="text-[#072635] text-2xl font-bold  ">
          Diagnosis History
        </h2>
      </div>

      <div className="px-4 py-3">
        {/* Chart Section */}
        <div className="bg-[#F4F0FE] rounded-2xl p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-800">Blood Pressure</h3>
            <select className="text-sm text-gray-600 bg-transparent border-none outline-none">
              <option>Last 6 months</option>
              <option>Last 12 months</option>
              <option>Last 2 years</option>
            </select>
          </div>

          <div className="flex flex-col lg:flex-row justify-between gap-6">
            {/* Line Chart */}
            <div className="flex-1 h-60">
              <Line data={data} options={options} />
            </div>

            {/* Right side reading details */}
            <div className="flex flex-col justify-center gap-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-pink-400"></span>
                <span className="font-semibold text-gray-700">Systolic</span>
              </div>
              <p className="text-gray-900 text-lg font-semibold">160</p>
              <p className="text-xs text-gray-500">Higher than Average</p>

              <div className="flex items-center gap-2 mt-3">
                <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                <span className="font-semibold text-gray-700">Diastolic</span>
              </div>
              <p className="text-gray-900 text-lg font-semibold">78</p>
              <p className="text-xs text-gray-500">Lower than Average</p>
            </div>
          </div>
        </div>

        {/* Lower Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <VitalsCard
            bgColor="bg-[#E0F3FA]"
            icon={respiratoryRate}
            title="Respiratory Rate"
            value="20 bpm"
            status="Normal"
          />

          <VitalsCard
            bgColor="bg-[#FFE6E9]"
            icon={temperatureIcon}
            title="Temperature"
            value="98.6°F"
            status="Normal"
          />

          <VitalsCard
            bgColor="bg-[#FFE6F1]"
            icon={heartIcon}
            title="Heart Rate"
            value="78 bpm"
            status="Lower than Average"
          />
        </div>
      </div>
    </div>
  );
};

export default DiagnosticHistory;

const VitalsCard = ({ bgColor, icon, title, value, status }) => {
  return (
    <div className={`rounded-2xl p-4 flex flex-col ${bgColor}`}>
      <img src={icon} alt={title} className="w-20 h-20 mb-2" />
      <h4 className="text-gray-700 text-sm">{title}</h4>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-xs mt-6 text-gray-500">{status}</p>
    </div>
  );
};
