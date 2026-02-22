// pages/SearchResultsPage.tsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const SearchResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { origin, destination, date } = location.state as any;

  // Mock trip data
  const trips = [
    { id: 1, time: "08:00 AM", price: 500 },
    { id: 2, time: "01:00 PM", price: 550 },
    { id: 3, time: "06:00 PM", price: 600 },
  ];

  const handleSelectTrip = (tripId: number) => {
    navigate("/seats", { state: { tripId } });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">
        Available Trips: {origin} → {destination} on {date}
      </h1>
      <ul className="space-y-4">
        {trips.map((trip) => (
          <li
            key={trip.id}
            className="border p-4 rounded flex justify-between items-center"
          >
            <span>{trip.time}</span>
            <span>₱{trip.price}</span>
            <button
              onClick={() => handleSelectTrip(trip.id)}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Select
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchResultsPage;