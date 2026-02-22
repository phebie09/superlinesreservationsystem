// pages/PaymentPage.tsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { tripId, selectedSeats, passengers } = location.state as any;

  const totalPrice = selectedSeats.length * 500; // mock price

  const handlePayment = () => {
    // Here you would integrate payment API
    navigate("/confirmation", {
      state: { tripId, selectedSeats, passengers, totalPrice },
    });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Payment</h1>
      <p>Total Seats: {selectedSeats.length}</p>
      <p>Total Price: ₱{totalPrice}</p>
      <button
        onClick={handlePayment}
        className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 mt-4"
      >
        Pay Now
      </button>
    </div>
  );
};

export default PaymentPage;