const bookings = [
  { id: "#BK-1024", name: "Sarah", car: "Tesla", status: "Active" },
  { id: "#BK-1023", name: "Michael", car: "BMW", status: "Active" },
  { id: "#BK-1022", name: "Emily", car: "Mercedes", status: "Pending" },
];

export default function BookingTable() {
  return (
    <div className="bg-white/5 p-6 rounded-2xl text-white border border-white/10">
      <h2 className="mb-4">Recent Bookings</h2>

      <table className="w-full text-left">
        <thead className="text-gray-400">
          <tr>
            <th>ID</th>
            <th>Client</th>
            <th>Car</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b, i) => (
            <tr key={i} className="border-t border-white/10">
              <td>{b.id}</td>
              <td>{b.name}</td>
              <td>{b.car}</td>
<td
  className={
    b.status === "Active"
      ? "text-green-400"
      : "text-yellow-400"
  }
>
  {b.status}
</td>            
</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}