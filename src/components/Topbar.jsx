import { FaSearch, FaBell, FaCog } from "react-icons/fa";

export default function Topbar() {
  return (
    <div className="flex items-center justify-between mb-6">

      {/* 🔍 Search */}
<div className="relative w-[650px] mt-4 ml-4">

  {/* Icon */}
  <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-white/70 text-lg z-10" />

  {/* Input */}
  <input
    type="text"
    placeholder="Search vehicles, bookings, customers..."
    className="w-full pl-14 pr-4 py-4 rounded-2xl 
    bg-white/5 backdrop-blur-xl 
    border border-white/10 
    text-white placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-purple-500
    transition-all duration-300 relative z-0"
  />

  {/* Glow effect */}
  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-xl opacity-0 hover:opacity-100 transition pointer-events-none"></div>

</div>

      {/* Right side */}
      <div className="flex items-center gap-6">

        {/* 🔔 Notification */}
        <div className="relative cursor-pointer group">
          <FaBell className="text-gray-400 text-xl group-hover:text-white transition" />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
        </div>

        {/* ⚙️ Settings */}
        <div className="cursor-pointer group">
          <FaCog className="text-gray-400 text-xl group-hover:text-white transition group-hover:rotate-90 duration-300" />
        </div>

        {/* 👤 User */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-2xl 
        bg-white/5 border border-white/10 
        hover:bg-white/10 transition cursor-pointer">

          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
            <span className="text-white font-bold">JD</span>
          </div>

          <div className="text-sm">
            <p className="text-white">John Doe</p>
            <p className="text-gray-400 text-xs">Premium Admin</p>
          </div>

        </div>

      </div>

    </div>
  );
}