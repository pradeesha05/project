import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../FacilitiesPage.css";

export default function FacilitiesPage() {
  const { hotelName, roomType } = useParams();
  const navigate = useNavigate();
  
  const defaultFacilities = [
    { id: "wifi", name: "High-Speed WiFi", icon: "🌐", price: 0 },
    { id: "ac", name: "Air Conditioning", icon: "❄️", price: 500 },
    { id: "tv", name: "Smart TV with Netflix", icon: "📺", price: 100 },
    { id: "minibar", name: "Mini Bar & Snacks", icon: "🍷", price: 200 },
    { id: "service", name: "24/7 Room Service", icon: "🛎️", price: 100 },
    { id: "safe", name: "In-room Electronic Safe", icon: "🔒", price: 50 },
    { id: "coffee", name: "Coffee & Tea Maker", icon: "☕", price: 0 },
    { id: "gym", name: "Modern Gym Access", icon: "🏋️", price: 500 },
  ];

  const [selected, setSelected] = useState(defaultFacilities.filter(f => f.price === 0).map(f => f.id));

  const toggleFacility = (id) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const totalPrice = defaultFacilities
    .filter(f => selected.includes(f.id))
    .reduce((sum, f) => sum + f.price, 0);

  return (
    <div className="fac-page-container">
      <div className="fac-card">
        <header className="fac-header">
          <button className="fac-back-btn" onClick={() => navigate(-1)}>← Back</button>
          <div className="fac-title-group">
            <p className="fac-kicker">Customise your stay</p>
            <h1>Room Facilities</h1>
            <p className="fac-subtitle">{decodeURIComponent(roomType)} at {decodeURIComponent(hotelName)}</p>
          </div>
        </header>

        <div className="fac-grid">
          {defaultFacilities.map((fac) => (
            <div 
              key={fac.id} 
              className={`fac-item ${selected.includes(fac.id) ? 'active' : ''}`}
              onClick={() => toggleFacility(fac.id)}
            >
              <div className="fac-icon">{fac.icon}</div>
              <div className="fac-info">
                <span className="fac-name">{fac.name}</span>
                <span className="fac-price">{fac.price === 0 ? 'Free' : `₹${fac.price}`}</span>
              </div>
              <div className="fac-checkbox">
                <div className={`checkbox-box ${selected.includes(fac.id) ? 'checked' : ''}`}>
                  {selected.includes(fac.id) && "✓"}
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer className="fac-footer">
          <div className="fac-total-container">
            <span className="fac-total-label">Total Charges:</span>
            <span className="fac-total-amount">₹{totalPrice}</span>
          </div>
          <button className="fac-confirm-btn" onClick={() => navigate(-1)}>
            Confirm Selection
          </button>
        </footer>
      </div>
    </div>
  );
}
