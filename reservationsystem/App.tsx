// App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./src/pages/HomePage";
import SearchResultPage from "./src/pages/SearchResultPage";
import SeatSelectionPage from "./src/pages/SeatSelectionPage";
import PassengerDetailsPage from "./src/pages/PassengerDetailsPage";
import PaymentPage from "./src/pages/PaymentPage";
import ConfirmationPage from "./src/pages/ConfirmationPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchResultPage />} />
        <Route path="/seats" element={<SeatSelectionPage />} />
        <Route path="/passenger" element={<PassengerDetailsPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
      </Routes>
    </Router>
  );
}

export default App;