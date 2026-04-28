import { useState } from "react";
import CarCard from "../components/CarCard";

const carsData = [
  {
    id: 1,
    name: "Tesla Model S",
    type: "Electric Luxury",
    price: 450,
    fuel: "Electric",
    seats: 5,
    rating: 4.9,
    status: "Available",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a",
  },
  {
    id: 2,
    name: "Porsche 911",
    type: "Sports Car",
    price: 890,
    fuel: "Petrol",
    seats: 2,
    rating: 5,
    status: "Rented",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
  },
  {
    id: 3,
    name: "Mercedes S-Class",
    type: "Executive Sedan",
    price: 720,
    fuel: "Hybrid",
    seats: 5,
    rating: 4.8,
    status: "Available",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
  },
];

export default function Cars() {

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedCar, setSelectedCar] = useState(null);
  

  // 🔥 FILTER + SEARCH
  const filteredCars = carsData
    .filter((car) =>
      filter === "All" ? true : car.status === filter
    )
    .filter((car) =>
      car.name.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-white font-bold">
            Fleet Management
          </h1>
          <p className="text-gray-400">
            Manage your premium vehicle collection
          </p>
        </div>

        {/* 🔥 ADD BUTTON */}
        <button
          onClick={() => alert("Add car clicked")}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:scale-105 transition"
        >
          + Add New Car
        </button>
      </div>

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white"
      />

      {/* Filters */}
      <div className="flex gap-4">
       {filteredCars.map((car) => (
  <div key={car.id}>

    <CarCard
      car={car}
      onView={() => setSelectedCar(car)}
    />

    {/* 🔥 DETAILS */}
    {selectedCar?.id === car.id && (
      <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-xl text-white">
        <h2 className="text-xl font-bold">{car.name}</h2>
        <p className="text-gray-400">{car.type}</p>

        <p className="mt-2">💰 ${car.price}</p>
        <p>⛽ {car.fuel}</p>
        <p>👥 {car.seats}</p>

        <button
          onClick={() => setSelectedCar(null)}
          className="mt-3 px-3 py-1 bg-red-500 rounded"
        >
          Close
        </button>
      </div>
    )}

  </div>
))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-6">
        {filteredCars.map((car) => (
          <CarCard key={car.id} car={car} onViewDetails={() => setSelectedCar(car)} />
        ))}
      </div>

    </div>
  );
}