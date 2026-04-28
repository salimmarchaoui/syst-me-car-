import { motion } from "framer-motion";
import { FaStar, FaUserFriends, FaCogs, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
  
export default function CarCard({ car,onView }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden text-white transition hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]"
    >
      {/* Image */}
      <div className="relative h-[200px] overflow-hidden">

        {/* Image */}
        <img
          src={car.image}
          className="w-full h-full object-cover transition duration-500 group-hover:scale-110 group-hover:blur-sm"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">

          <button className="p-3 bg-blue-500 rounded-xl hover:scale-110 transition">
            <FaEdit />
          </button>

          <button className="p-3 bg-red-500 rounded-xl hover:scale-110 transition">
            <FaTrash />
          </button>

        </div>

        {/* Status */}
        <span className={`absolute top-4 left-4 px-3 py-1 text-xs rounded-full 
        ${car.status === "Available"
          ? "bg-green-500/20 text-green-400"
          : "bg-blue-500/20 text-blue-400"}`}>
          {car.status}
        </span>

        {/* Rating */}
        <span className="absolute top-4 right-4 px-2 py-1 text-xs bg-black/40 rounded flex items-center gap-1">
          <FaStar className="text-yellow-400" />
          {car.rating}
        </span>

      </div>

      {/* Content */}
      <div className="p-5">

        <p className="text-gray-400 text-sm">{car.type}</p>
        <h2 className="text-xl font-bold">{car.name}</h2>

        {/* Specs */}
        <div className="flex gap-4 text-gray-400 text-sm mt-3">
          <span className="flex items-center gap-1">
            <FaCogs /> {car.fuel}
          </span>
          <span className="flex items-center gap-1">
            <FaUserFriends /> {car.seats}
          </span>
          <span>Auto</span>
        </div>

        {/* Price */}
        <div className="flex justify-between items-center mt-6">
          <div>
            <p className="text-gray-400 text-sm">Price per day</p>
            <h3 className="text-xl font-bold">${car.price}</h3>
          </div>

         <button onClick={onView}
  className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500"
>
  View Details
</button>
        </div>

      </div>
    </motion.div>
  );
}