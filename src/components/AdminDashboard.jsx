import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [hotelStatuses, setHotelStatuses] = useState({});
  const [filterDistrict, setFilterDistrict] = useState("All");

  useEffect(() => {
    const isAdmin = sessionStorage.getItem("isAdmin") === "true";
    if (!isAdmin) {
      navigate("/admin-login");
      return;
    }

    const savedStatuses = JSON.parse(localStorage.getItem("hotelStatuses") || "{}");
    setHotelStatuses(savedStatuses);
  }, [navigate]);

  const allHotels = [
    // KASARAGOD
    { hid: 85, name: "Halifax INN", district: "Kasaragod" },
    { hid: 86, name: "Chandralayam Heritage Homestay", district: "Kasaragod" },
    { hid: 87, name: "Hotel Bekal International", district: "Kasaragod" },
    { hid: 88, name: "Bekal Fort Inn", district: "Kasaragod" },
    { hid: 89, name: "Shrigo Resorts and Spa", district: "Kasaragod" },
    { hid: 90, name: "Oaks Residency", district: "Kasaragod" },
    { hid: 91, name: "Hotel Bekal Palace", district: "Kasaragod" },
    { hid: 92, name: "Bekal Village Homestay", district: "Kasaragod" },
    { hid: 93, name: "Bekal Fort Resorts", district: "Kasaragod" },
    { hid: 94, name: "Bekal HomeStay and Resorts", district: "Kasaragod" },
    { hid: 95, name: "Malabar Ocean Front Resort and Spa, Bekal", district: "Kasaragod" },
    { hid: 96, name: "Gateway Bekal", district: "Kasaragod" },
    { hid: 97, name: "Taj Bekal Resort and Spa", district: "Kasaragod" },
    { hid: 98, name: "Lalit Resort", district: "Kasaragod" },
    { hid: 101, name: "Ranipuram Hill View", district: "Kasaragod" },
    { hid: 102, name: "Misty Heights Resort", district: "Kasaragod" },
    { hid: 103, name: "Valiyaparamba Houseboats", district: "Kasaragod" },
    { hid: 104, name: "Island Breeze Homestay", district: "Kasaragod" },
    { hid: 105, name: "Serene Woods Stay", district: "Kasaragod" },
    { hid: 106, name: "Lake Temple Guest House", district: "Kasaragod" },
    { hid: 107, name: "City Plaza Kasaragod", district: "Kasaragod" },
    { hid: 108, name: "Kasaragod Heritage Inn", district: "Kasaragod" },
    { hid: 109, name: "Hilltop Retreat", district: "Kasaragod" },
    { hid: 110, name: "Sky View Lodge", district: "Kasaragod" },

    // KANNUR
    { hid: 201, name: "Theyyam Heritage Home", district: "Kannur" },
    { hid: 202, name: "North Malabar Stay", district: "Kannur" },
    { hid: 203, name: "Muzhappilangad Beach Resort", district: "Kannur" },
    { hid: 204, name: "Drive-In Beach Inn", district: "Kannur" },
    { hid: 205, name: "Fort View Residency", district: "Kannur" },
    { hid: 206, name: "Oceanic Stay Kannur", district: "Kannur" },
    { hid: 207, name: "Aralam Wildlife Resort", district: "Kannur" },
    { hid: 208, name: "Forest Edge Homestay", district: "Kannur" },
    { hid: 209, name: "Temple View Guest House", district: "Kannur" },
    { hid: 210, name: "Riverside Residency", district: "Kannur" },
    { hid: 211, name: "Island Retreat Kannur", district: "Kannur" },
    { hid: 212, name: "Dharmadam Backwater Stay", district: "Kannur" },

    { hid: 13, name: "Grand Wayanad Resort", district: "Wayanad" },
    { hid: 14, name: "Premium Wayanad Stay", district: "Wayanad" },
    { hid: 15, name: "Authentic Wayanad Homestay", district: "Wayanad" },
    { hid: 16, name: "Wayanad City Inn", district: "Wayanad" },
    { hid: 17, name: "Wayanad Budget Lodge", district: "Wayanad" },
    { hid: 18, name: "Nature Retreat Wayanad", district: "Wayanad" },
    { hid: 19, name: "Grand Kozhikode Resort", district: "Kozhikode" },
    { hid: 20, name: "Premium Kozhikode Stay", district: "Kozhikode" },
    { hid: 21, name: "Authentic Kozhikode Homestay", district: "Kozhikode" },
    { hid: 22, name: "Kozhikode City Inn", district: "Kozhikode" },
    { hid: 23, name: "Kozhikode Budget Lodge", district: "Kozhikode" },
    { hid: 24, name: "Nature Retreat Kozhikode", district: "Kozhikode" },
    { hid: 25, name: "Grand Malappuram Resort", district: "Malappuram" },
    { hid: 26, name: "Premium Malappuram Stay", district: "Malappuram" },
    { hid: 27, name: "Authentic Malappuram Homestay", district: "Malappuram" },
    { hid: 28, name: "Malappuram City Inn", district: "Malappuram" },
    { hid: 29, name: "Malappuram Budget Lodge", district: "Malappuram" },
    { hid: 30, name: "Nature Retreat Malappuram", district: "Malappuram" },
    { hid: 31, name: "Grand Palakkad Resort", district: "Palakkad" },
    { hid: 32, name: "Premium Palakkad Stay", district: "Palakkad" },
    { hid: 33, name: "Authentic Palakkad Homestay", district: "Palakkad" },
    { hid: 34, name: "Palakkad City Inn", district: "Palakkad" },
    { hid: 35, name: "Palakkad Budget Lodge", district: "Palakkad" },
    { hid: 36, name: "Nature Retreat Palakkad", district: "Palakkad" },
    { hid: 37, name: "Grand Thrissur Resort", district: "Thrissur" },
    { hid: 38, name: "Premium Thrissur Stay", district: "Thrissur" },
    { hid: 39, name: "Authentic Thrissur Homestay", district: "Thrissur" },
    { hid: 40, name: "Thrissur City Inn", district: "Thrissur" },
    { hid: 41, name: "Thrissur Budget Lodge", district: "Thrissur" },
    { hid: 42, name: "Nature Retreat Thrissur", district: "Thrissur" },
    { hid: 43, name: "Grand Ernakulam Resort", district: "Ernakulam" },
    { hid: 44, name: "Premium Ernakulam Stay", district: "Ernakulam" },
    { hid: 45, name: "Authentic Ernakulam Homestay", district: "Ernakulam" },
    { hid: 46, name: "Ernakulam City Inn", district: "Ernakulam" },
    { hid: 47, name: "Ernakulam Budget Lodge", district: "Ernakulam" },
    { hid: 48, name: "Nature Retreat Ernakulam", district: "Ernakulam" },
    { hid: 49, name: "Grand Idukki Resort", district: "Idukki" },
    { hid: 50, name: "Premium Idukki Stay", district: "Idukki" },
    { hid: 51, name: "Authentic Idukki Homestay", district: "Idukki" },
    { hid: 52, name: "Idukki City Inn", district: "Idukki" },
    { hid: 53, name: "Idukki Budget Lodge", district: "Idukki" },
    { hid: 54, name: "Nature Retreat Idukki", district: "Idukki" },
    { hid: 55, name: "Grand Kottayam Resort", district: "Kottayam" },
    { hid: 56, name: "Premium Kottayam Stay", district: "Kottayam" },
    { hid: 57, name: "Authentic Kottayam Homestay", district: "Kottayam" },
    { hid: 58, name: "Kottayam City Inn", district: "Kottayam" },
    { hid: 59, name: "Kottayam Budget Lodge", district: "Kottayam" },
    { hid: 60, name: "Nature Retreat Kottayam", district: "Kottayam" },
    { hid: 61, name: "Grand Alappuzha Resort", district: "Alappuzha" },
    { hid: 62, name: "Premium Alappuzha Stay", district: "Alappuzha" },
    { hid: 63, name: "Authentic Alappuzha Homestay", district: "Alappuzha" },
    { hid: 64, name: "Alappuzha City Inn", district: "Alappuzha" },
    { hid: 65, name: "Alappuzha Budget Lodge", district: "Alappuzha" },
    { hid: 66, name: "Nature Retreat Alappuzha", district: "Alappuzha" },
    { hid: 67, name: "Grand Pathanamthitta Resort", district: "Pathanamthitta" },
    { hid: 68, name: "Premium Pathanamthitta Stay", district: "Pathanamthitta" },
    { hid: 69, name: "Authentic Pathanamthitta Homestay", district: "Pathanamthitta" },
    { hid: 70, name: "Pathanamthitta City Inn", district: "Pathanamthitta" },
    { hid: 71, name: "Pathanamthitta Budget Lodge", district: "Pathanamthitta" },
    { hid: 72, name: "Nature Retreat Pathanamthitta", district: "Pathanamthitta" },
    { hid: 73, name: "Grand Kollam Resort", district: "Kollam" },
    { hid: 74, name: "Premium Kollam Stay", district: "Kollam" },
    { hid: 75, name: "Authentic Kollam Homestay", district: "Kollam" },
    { hid: 76, name: "Kollam City Inn", district: "Kollam" },
    { hid: 77, name: "Kollam Budget Lodge", district: "Kollam" },
    { hid: 78, name: "Nature Retreat Kollam", district: "Kollam" },
    { hid: 79, name: "Grand Thiruvananthapuram Resort", district: "Thiruvananthapuram" },
    { hid: 80, name: "Premium Thiruvananthapuram Stay", district: "Thiruvananthapuram" },
    { hid: 81, name: "Authentic Thiruvananthapuram Homestay", district: "Thiruvananthapuram" },
    { hid: 82, name: "Thiruvananthapuram City Inn", district: "Thiruvananthapuram" },
    { hid: 83, name: "Thiruvananthapuram Budget Lodge", district: "Thiruvananthapuram" },
    { hid: 84, name: "Nature Retreat Thiruvananthapuram", district: "Thiruvananthapuram" },
    { hid: 999, name: "Classic Tourist Home", district: "Other" },
    { hid: 998, name: "Premium Heritage Stay", district: "Other" }
  ];

  const districts = ["All", ...new Set(allHotels.map(h => h.district))];

  const toggleStatus = (hid) => {
    const newStatuses = {
      ...hotelStatuses,
      [hid]: !hotelStatuses[hid]
    };
    setHotelStatuses(newStatuses);
    localStorage.setItem("hotelStatuses", JSON.stringify(newStatuses));
  };

  const handleLogout = () => {
    sessionStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };

  const filteredHotels = filterDistrict === "All" 
    ? allHotels 
    : allHotels.filter(h => h.district === filterDistrict);

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="header-content">
          <h1>Admin Control Panel</h1>
          <button onClick={handleLogout} className="admin-logout">Logout</button>
        </div>
      </header>

      <main className="admin-main">
        <section className="hotel-management">
          <div className="section-header-row">
            <div>
              <h2>Hotel Inventory Management</h2>
              <p className="section-desc">Centralized control for all Kerala districts and AI-suggested stays.</p>
            </div>
            <div className="filter-group">
              <label>Filter by District:</label>
              <select 
                value={filterDistrict} 
                onChange={(e) => setFilterDistrict(e.target.value)}
                className="district-filter"
              >
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>
          
          <div className="admin-hotel-list">
            <div className="list-header">
              <span>Stay Name</span>
              <span>District / Tag</span>
              <span>Status</span>
              <span>Action</span>
            </div>
            {filteredHotels.map(hotel => (
              <div key={hotel.hid} className="hotel-row">
                <span className="hotel-name">{hotel.name}</span>
                <span className="district-tag">{hotel.district}</span>
                <span className={`status-pill ${hotelStatuses[hotel.hid] ? 'disabled' : 'active'}`}>
                  {hotelStatuses[hotel.hid] ? 'Fully Booked / Maintenance' : 'Active'}
                </span>
                <button 
                  onClick={() => toggleStatus(hotel.hid)}
                  className={`toggle-btn ${hotelStatuses[hotel.hid] ? 'enable' : 'disable'}`}
                >
                  {hotelStatuses[hotel.hid] ? 'Enable Stay' : 'Disable Stay'}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
