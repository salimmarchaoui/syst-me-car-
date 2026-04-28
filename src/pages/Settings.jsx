export default function Settings() {
  return (
    <div className="space-y-6">

      <h1 className="text-3xl text-white font-bold">Settings</h1>

      <div className="bg-white/5 p-6 rounded-2xl text-white border border-white/10 space-y-4">

        <input
          type="text"
          placeholder="Company Name"
          className="w-full p-3 bg-white/10 rounded-xl"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 bg-white/10 rounded-xl"
        />

        <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-500 rounded-xl">
          Save Changes
        </button>

      </div>

    </div>
  );
}