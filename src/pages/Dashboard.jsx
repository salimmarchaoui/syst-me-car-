import { motion } from "framer-motion";
import { FaCar, FaUsers } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";
import { IoMdCalendar } from "react-icons/io";

import LineChartBox from "../components/LineChart";
import DonutChartBox from "../components/DonutChart";
import BookingTable from "../components/BookingTable";

const stats = [
  {
    title: "Total Vehicles",
    value: "115",
    icon: <FaCar />,
    growth: "+12%",
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Active Rentals",
    value: "48",
    icon: <IoMdCalendar />,
    growth: "+8%",
    color: "from-pink-500 to-purple-500",
  },
  {
    title: "Revenue",
    value: "$72.4K",
    icon: <MdAttachMoney />,
    growth: "+15%",
    color: "from-green-400 to-emerald-500",
  },
  {
    title: "Customers",
    value: "1,248",
    icon: <FaUsers />,
    growth: "-3%",
    color: "from-orange-500 to-red-500",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white font-bold">
            Dashboard Overview
          </h1>
          <p className="text-gray-400">
            Welcome back! Here's what's happening.
          </p>
        </div>

        {/* Status badge */}
        <div className="px-4 py-2 rounded-xl bg-green-500/10 text-green-400 text-sm border border-green-500/20">
          ↗ All systems operational
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="relative p-6 rounded-2xl border border-white/10 
            bg-gradient-to-br from-white/5 to-white/0 
            backdrop-blur-xl text-white overflow-hidden
            hover:shadow-[0_0_40px_rgba(168,85,247,0.25)] transition duration-300"
          >

            {/* Glow */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-r ${item.color} blur-3xl opacity-20`} />

            {/* Top */}
            <div className="flex items-center justify-between">

              {/* Icon */}
              <div className={`w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-r ${item.color} text-white text-xl`}>
                {item.icon}
              </div>

              {/* Growth */}
              <span className={`text-sm font-semibold ${item.growth.includes("-") ? "text-red-400" : "text-green-400"}`}>
                {item.growth}
              </span>
            </div>

            {/* Content */}
            <div className="mt-6">
              <p className="text-gray-400 text-sm">{item.title}</p>
              <h2 className="text-3xl font-bold mt-1">{item.value}</h2>
            </div>

            {/* Mini bars */}
            <div className="flex items-end gap-1 mt-6 h-12">
              {[6, 3, 8, 5, 10, 9].map((h, i) => (
                <div
                  key={i}
                  className={`w-3 rounded bg-gradient-to-t ${item.color}`}
                  style={{ height: `${h * 4}px` }}
                ></div>
              ))}
            </div>

          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <LineChartBox />
        </div>

        <DonutChartBox />
      </div>

      {/* Table */}
      <BookingTable />

    </div>
  );
}