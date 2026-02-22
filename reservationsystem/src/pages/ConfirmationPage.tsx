// pages/ConfirmationPage.tsx
import React from "react";
import { useLocation } from "react-router-dom";

const ConfirmationPage: React.FC = () => {
  const location = useLocation();
  const { tripId, selectedSeats, passengers, totalPrice } = location.state as any;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Booking Confirmed!</h1>
      <p>Trip ID: {tripId}</p>
      <p>Total Seats: {selectedSeats.join(", ")}</p>
      <p>Total Price: ₱{totalPrice}</p>
      <h2 className="mt-4 font-semibold">Passenger(s):</h2>
      <ul>
        {passengers.map((p: any, i: number) => (
          <li key={i}>
            {p.name}, Age: {p.age}, Seat: {selectedSeats[i]}
          </li>
        ))}
      </ul>
      <p className="mt-4">Please show this confirmation at the terminal before boarding.</p>
    </div>
  );
};

export default ConfirmationPage;