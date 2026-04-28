import { FaSearch } from "react-icons/fa";

const clients = [
  {
    name: "Sarah Johnson",
    email: "sarah@email.com",
    phone: "+1 555 123",
    location: "New York",
    bookings: 12,
    spent: "$5400",
    status: "Active",
    initials: "SJ",
    color: "from-blue-500 to-cyan-400",
  },
  {
    name: "Michael Chen",
    email: "michael@email.com",
    phone: "+1 555 234",
    location: "Los Angeles",
    bookings: 8,
    spent: "$4640",
    status: "Active",
    initials: "MC",
    color: "from-pink-500 to-purple-500",
  },
  {
    name: "Emily Brown",
    email: "emily@email.com",
    phone: "+1 555 345",
    location: "Chicago",
    bookings: 15,
    spent: "$10800",
    status: "VIP",
    initials: "EB",
    color: "from-green-400 to-emerald-500",
  },
  {
    name: "David Wilson",
    email: "david@email.com",
    phone: "+1 555 456",
    location: "Miami",
    bookings: 6,
    spent: "$3900",
    status: "Active",
    initials: "DW",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "Lisa Anderson",
    email: "lisa@email.com",
    phone: "+1 555 567",
    location: "Seattle",
    bookings: 3,
    spent: "$2670",
    status: "Inactive",
    initials: "LA",
    color: "from-indigo-500 to-blue-500",
  },
];

export default function Clients() {
  return (
    <div className="space-y-6 text-white">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Client Management</h1>
          <p className="text-gray-400">
            Manage your customer database
          </p>
        </div>

        <button className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105 transition">
          + Add New Client
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <FaSearch className="absolute left-4 top-3 text-gray-400" />
        <input
          type="text"
          placeholder="Search clients..."
          className="w-full pl-10 p-3 rounded-xl bg-white/5 border border-white/10"
        />
      </div>

      {/* Table */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">

        <table className="w-full text-left">

          <thead className="text-gray-400 text-sm border-b border-white/10">
            <tr>
              <th className="p-4">CLIENT</th>
              <th>CONTACT</th>
              <th>LOCATION</th>
              <th>BOOKINGS</th>
              <th>SPENT</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {clients.map((c, i) => (
              <tr
                key={i}
                className="border-t border-white/10 hover:bg-white/5 transition"
              >
                {/* Client */}
                <td className="p-4 flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r ${c.color}`}>
                    {c.initials}
                  </div>
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-xs text-gray-400">ID: #{i + 1}</p>
                  </div>
                </td>

                {/* Contact */}
                <td>
                  <p>{c.email}</p>
                  <p className="text-xs text-gray-400">{c.phone}</p>
                </td>

                {/* Location */}
                <td>{c.location}</td>

                {/* Bookings */}
                <td>{c.bookings}</td>

                {/* Spent */}
                <td>{c.spent}</td>

                {/* Status */}
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm
                      ${
                        c.status === "Active"
                          ? "bg-green-500/20 text-green-400"
                          : c.status === "VIP"
                          ? "bg-purple-500/20 text-purple-400"
                          : "bg-gray-500/20 text-gray-400"
                      }
                    `}
                  >
                    {c.status}
                  </span>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}