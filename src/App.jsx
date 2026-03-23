import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login.jsx";
import Districtpage from "./components/DistrictPage.jsx";
import HotelPage from "./components/HotelPage.jsx";
import RoomPage from "./components/RoomPage.jsx";
import FacilitiesPage from "./components/FacilitiesPage.jsx";
import BookingPage from "./components/BookingPage.jsx";
import PaymentPage from "./components/PaymentPage.jsx";
import HistoryPage from "./components/HistoryPage.jsx";
import AdminLogin from "./components/AdminLogin.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import SearchResults from "./components/SearchResults.jsx";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login page */}
        <Route path="/" element={<Login />} />
        
        {/* District selection page */}
        <Route path="/district/:name" element={<Districtpage />} />

        {/* Search results page */}
        <Route path="/search-results" element={<SearchResults />} />

        {/* FIX: Add a base route for /hotels so it doesn't show a blank screen */}
        <Route path="/hotels" element={<HotelPage />} />
        <Route path="/hotels/:name" element={<HotelPage />} />
        <Route path="/rooms/:districtName/:hotelName" element={<RoomPage />} />
        <Route path="/facilities/:hotelName/:roomType" element={<FacilitiesPage />} />
        <Route path="/booking/:hotelName/:roomType" element={<BookingPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

      </Routes>
    </Router>
  );
}

export default App;