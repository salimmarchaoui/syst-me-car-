const contracts = [
  { id: "#C-1001", client: "Sarah", car: "Tesla", status: "Signed" },
  { id: "#C-1002", client: "Michael", car: "BMW", status: "Pending" },
];

export default function Contracts() {
  return (
    <div className="space-y-6">

      <h1 className="text-3xl text-white font-bold">Contracts</h1>

      <div className="bg-white/5 p-6 rounded-2xl text-white border border-white/10">
        <table className="w-full">
          <thead className="text-gray-400">
            <tr>
              <th>ID</th>
              <th>Client</th>
              <th>Car</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {contracts.map((c, i) => (
              <tr key={i} className="border-t border-white/10">
                <td>{c.id}</td>
                <td>{c.client}</td>
                <td>{c.car}</td>
                <td className="text-purple-400">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}