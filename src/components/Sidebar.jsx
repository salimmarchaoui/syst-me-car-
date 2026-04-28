import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCar, FaUsers } from "react-icons/fa";
import { MdDashboard, MdSettings } from "react-icons/md";
import { IoMdCalendar } from "react-icons/io";
import { HiDocumentText } from "react-icons/hi";

const links = [
  { name: "Dashboard", path: "/", icon: <MdDashboard /> },
  { name: "Cars", path: "/cars", icon: <FaCar /> },
  { name: "Bookings", path: "/bookings", icon: <IoMdCalendar /> },
  { name: "Clients", path: "/clients", icon: <FaUsers /> },
  { name: "Contracts", path: "/contracts", icon: <HiDocumentText /> },
  { name: "Settings", path: "/settings", icon: <MdSettings /> },
];

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gradient-to-b from-[#0B1220] to-[#020617] text-white p-5 flex flex-col justify-between">

      {/* Logo */}
      <div>
        <h1 className="text-xl font-bold mb-10 flex items-center gap-2">
          🚗 LuxeRental
        </h1>

        {/* Links */}
        <ul className="space-y-3">
          {links.map((link, i) => (
            <li key={i}>
              <NavLink to={link.path}>
                {({ isActive }) => (
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300
                      
                      ${
                        isActive
                          ? "bg-gradient-to-r from-purple-600 to-blue-500 shadow-[0_0_20px_rgba(168,85,247,0.6)]"
                          : "hover:bg-white/10"
                      }
                    `}
                  >
                    <span className="text-lg">{link.icon}</span>
                    <span>{link.name}</span>
                  </motion.div>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* User */}
      <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center font-bold">
          AG
        </div>
        <div>
          <p className="font-semibold">Admin</p>
          <p className="text-xs text-gray-400">Premium</p>
        </div>
      </div>

    </div>
  );
}