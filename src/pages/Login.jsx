import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0B1220] via-[#0A0F1C] to-[#111827] relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-purple-500/30 blur-3xl top-10 left-10"></div>
      <div className="absolute w-96 h-96 bg-blue-500/30 blur-3xl bottom-10 right-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-2xl p-8 rounded-2xl w-96 text-white border border-white/10 shadow-2xl"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Welcome Back 👋
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded-xl bg-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-3 rounded-xl bg-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        <button
          onClick={() => navigate("/")}
          className="w-full p-3 bg-gradient-to-r from-purple-600 to-blue-500 rounded-xl font-bold hover:scale-105 transition"
        >
          Login
        </button>

        <p className="text-sm mt-4 text-gray-400 text-center">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-purple-400 cursor-pointer hover:underline"
          >
            Register
          </span>
        </p>
      </motion.div>

    </div>
  );
}