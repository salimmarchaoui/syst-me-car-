import BookingTable from "../components/BookingTable";

export default function Bookings() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl text-white font-bold">Bookings</h1>
        <p className="text-gray-400">Manage reservations</p>
      </div>

      <BookingTable />

    </div>
  );
}