import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0B1220] via-[#0A0F1C] to-[#111827] relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-96 h-96 bg-pink-500/30 blur-3xl top-10 right-10"></div>
      <div className="absolute w-96 h-96 bg-blue-500/30 blur-3xl bottom-10 left-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-2xl p-8 rounded-2xl w-96 text-white border border-white/10 shadow-2xl"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Create Account 🚀
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full mb-4 p-3 rounded-xl bg-white/10 focus:ring-2 focus:ring-pink-500 outline-none"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded-xl bg-white/10 focus:ring-2 focus:ring-pink-500 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-3 rounded-xl bg-white/10 focus:ring-2 focus:ring-pink-500 outline-none"
        />

        <button
          onClick={() => navigate("/")}
          className="w-full p-3 bg-gradient-to-r from-pink-500 to-blue-500 rounded-xl font-bold hover:scale-105 transition"
        >
          Register
        </button>

        <p className="text-sm mt-4 text-gray-400 text-center">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-pink-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </motion.div>

    </div>
  );
}