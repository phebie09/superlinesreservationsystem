// pages/PassengerDetailsPage.tsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PassengerDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { tripId, selectedSeats } = location.state as any;

  const [passengers, setPassengers] = useState(
    Array(selectedSeats.length).fill({ name: "", age: "" })
  );

  const handleChange = (index: number, field: string, value: string) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const handleNext = () => {
    navigate("/payment", { state: { tripId, selectedSeats, passengers } });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Passenger Details</h1>
      {passengers.map((p, index) => (
        <div key={index} className="mb-4 border p-4 rounded">
          <h2 className="font-semibold mb-2">Seat {selectedSeats[index]}</h2>
          <input
            type="text"
            placeholder="Full Name"
            value={p.name}
            onChange={(e) => handleChange(index, "name", e.target.value)}
            className="border p-2 rounded w-full mb-2"
          />
          <input
            type="number"
            placeholder="Age"
            value={p.age}
            onChange={(e) => handleChange(index, "age", e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
      ))}
      <button
        onClick={handleNext}
        className="bg-green-600 text-white p-2 rounded hover:bg-green-700"
      >
        Next
      </button>
    </div>
  );
};

export default PassengerDetailsPage;