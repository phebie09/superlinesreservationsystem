// pages/SeatSelectionPage.tsx
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SeatSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { tripId } = location.state as any;

  // Mock seat layout
  const rows = 5;
  const seatsPerRow = 4;
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  const toggleSeat = (seatNumber: number) => {
    setSelectedSeats((prev) =>
      prev.includes(seatNumber)
        ? prev.filter((s) => s !== seatNumber)
        : [...prev, seatNumber]
    );
  };

  const handleNext = () => {
    navigate("/passenger", { state: { tripId, selectedSeats } });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Select Seats</h1>
      <div className="grid grid-cols-4 gap-2 max-w-xs">
        {Array.from({ length: rows * seatsPerRow }, (_, i) => (
          <button
            key={i}
            onClick={() => toggleSeat(i + 1)}
            className={`border p-2 rounded ${selectedSeats.includes(i + 1) ? "bg-blue-600 text-white" : ""
              }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <button
        onClick={handleNext}
        disabled={selectedSeats.length === 0}
        className="mt-4 bg-green-600 text-white p-2 rounded hover:bg-green-700 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default SeatSelectionPage;
