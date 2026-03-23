import { useState, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "../BookingPage.css";
import "../FacilitiesPage.css";

export default function BookingPage() {
  const { hotelName, roomType } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const hidFromUrl = queryParams.get("hid");
  const hid = (hidFromUrl && hidFromUrl !== "null") ? hidFromUrl : sessionStorage.getItem("currentHid");
  
  if (hid && hid !== "null") {
    sessionStorage.setItem("currentHid", hid);
  }

  const pricePerNight = parseInt(queryParams.get("price") || "0");
  const packageDays = parseInt(queryParams.get("days") || "1");
  const packageNights = parseInt(queryParams.get("nights") || (packageDays > 1 ? packageDays - 1 : 1));
  const totalBudget = parseInt(queryParams.get("budget") || "999999");

  const defaultFacilities = [
    { id: "wifi", name: "High-Speed WiFi", icon: "🌐", price: 0 },
    { id: "ac", name: "Air Conditioning", icon: "❄️", price: 500 },
    { id: "breakfast", name: "Buffet Breakfast", icon: "🍳", price: 1000 },
    { id: "lunch", name: "Gourmet Lunch", icon: "🍱", price: 1000 },
    { id: "dinner", name: "Royal Dinner", icon: "🍽️", price: 1000 },
    { id: "tv", name: "Smart TV with Netflix", icon: "📺", price: 100 },
    { id: "minibar", name: "Mini Bar & Snacks", icon: "🍷", price: 200 },
    { id: "service", name: "24/7 Room Service", icon: "🛎️", price: 100 },
    { id: "safe", name: "In-room Electronic Safe", icon: "🔒", price: 50 },
    { id: "coffee", name: "Coffee & Tea Maker", icon: "☕", price: 0 },
    { id: "gym", name: "Modern Gym Access", icon: "🏋️", price: 500 },
  ];

  const [selectedFac, setSelectedFac] = useState(
    defaultFacilities.filter((f) => f.price === 0).map((f) => f.id)
  );
  const [showExceedModal, setShowExceedModal] = useState(null);

  const roomTotal = packageNights * pricePerNight;
  const facilityTotal = defaultFacilities
    .filter((f) => selectedFac.includes(f.id))
    .reduce((sum, f) => sum + f.price, 0);

  const serviceCharge = 250;
  const grandTotal = roomTotal + facilityTotal + serviceCharge;

  const toggleFacility = (id) => {
    const facility = defaultFacilities.find(f => f.id === id);
    const isCurrentlySelected = selectedFac.includes(id);
    
    if (!isCurrentlySelected) {
      const currentFacTotal = defaultFacilities
        .filter((f) => selectedFac.includes(f.id))
        .reduce((sum, f) => sum + f.price, 0);
      
      const newTotal = roomTotal + currentFacTotal + facility.price + serviceCharge;
      
      if (newTotal > totalBudget) {
        setShowExceedModal({
            id: facility.id,
            name: facility.name,
            price: facility.price,
            excess: newTotal - totalBudget,
            potentialTotal: newTotal
        });
        return;
      }
    }

    setSelectedFac((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleProceedAnyway = () => {
    if (showExceedModal) {
      setSelectedFac((prev) => [...prev, showExceedModal.id]);
      setShowExceedModal(null);
    }
  };

  const handleBooking = async () => {
    console.log("Booking Attempt - HID:", hid);

    const selectedFacilitiesData = defaultFacilities
      .filter(f => selectedFac.includes(f.id) && f.price > 0)
      .map(f => ({ name: f.name, price: f.price }));

    if (!hid || hid === "undefined" || hid === "null") {
      alert("Error: Hotel ID not found. Current URL: " + window.location.href);
      return;
    }

    const navigateToPayment = () => {
      const allSelectedFac = defaultFacilities
        .filter(f => selectedFac.includes(f.id))
        .map(f => ({ name: f.name, price: f.price }));
      
      const facilitiesParam = encodeURIComponent(JSON.stringify(allSelectedFac));
      const activitiesParam = queryParams.get("activities") || "";
      const adults = queryParams.get("adults") || "1";
      const kids = queryParams.get("kids") || "0";
      const startDate = queryParams.get("startDate") || "";

      navigate(`/payment?amount=${grandTotal}&hid=${hid}&hotelName=${encodeURIComponent(hotelName)}&roomType=${encodeURIComponent(roomType)}&days=${packageDays}&nights=${packageNights}&adults=${adults}&kids=${kids}&startDate=${startDate}&activities=${activitiesParam}&facilities=${facilitiesParam}`);
    };

    if (selectedFacilitiesData.length === 0) {
      // No paid facilities selected, just proceed to payment
      navigateToPayment();
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/saveFacilities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hid: hid,
          facilities: selectedFacilitiesData
        }),
      });

      if (response.ok) {
        navigateToPayment();
      } else {
        const errorData = await response.json();
        alert("Error saving facilities: " + (errorData.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error saving facilities:", error);
      alert("Error: Could not connect to server or request failed.");
    }
  };

  return (
    <div className="booking-page-wrapper saas-entrance">
      {showExceedModal && (
        <div className="nearby-modal-overlay" onClick={() => setShowExceedModal(null)}>
            <div className="nearby-modal exceed-modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <p className="modal-kicker" style={{color: '#ef4444'}}>Budget Warning</p>
                    <h2 className="modal-title">Limit Reached</h2>
                </div>
                <div className="exceed-content">
                    <p>Adding <strong>{showExceedModal.name}</strong> (+₹{showExceedModal.price}) will exceed your allocated budget by <strong>₹{showExceedModal.excess}</strong>.</p>
                    <div className="budget-comparison">
                        <div className="budget-item">
                            <span>Your Budget</span>
                            <strong>₹{totalBudget}</strong>
                        </div>
                        <div className="budget-item highlight">
                            <span>New Total</span>
                            <strong>₹{showExceedModal.potentialTotal}</strong>
                        </div>
                    </div>
                    <p className="ai-suggestion-note">✨ AI Tip: Consider removing another premium facility to accommodate this selection within your plan.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button className="booking-confirm-btn" style={{ flex: 1, background: '#64748b' }} onClick={() => setShowExceedModal(null)}>
                    Got it
                  </button>
                  <button className="booking-confirm-btn" style={{ flex: 1 }} onClick={handleProceedAnyway}>
                    Proceed Anyway
                  </button>
                </div>
            </div>
        </div>
      )}

      <div className="booking-container">
        <header className="booking-header">
          <button className="fac-back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
          <div className="booking-title-group">
            <p className="fac-kicker">Final Step</p>
            <h1>Your Custom Travel Package</h1>
            <p className="fac-subtitle">
              Finalize your {packageDays}-day stay in the {decodeURIComponent(roomType)} at {decodeURIComponent(hotelName)}
            </p>
          </div>
          <div className="budget-tracker">
            <span className="tracker-label">Budget Progress</span>
            {totalBudget !== 999999 && (
              <div className="tracker-bar">
                <div 
                  className="tracker-fill" 
                  style={{ 
                      width: `${Math.min((grandTotal / totalBudget) * 100, 100)}%`, 
                      backgroundColor: (grandTotal / totalBudget) > 0.9 ? '#ef4444' : '#0d9488' 
                  }}
                ></div>
              </div>
            )}
            <span className="tracker-stat">
              {grandTotal} {totalBudget !== 999999 ? `/ ${totalBudget}` : ""}
            </span>
          </div>
        </header>

        <section className="booking-facilities-section">
          <div className="section-divider">
            <span>Enhance Your Experience</span>
          </div>
          
          <div className="facilities-content">
            <h2 className="section-title">Personalized Amenities</h2>
            <div className="fac-grid">
              {defaultFacilities.map((fac, index) => (
                <div
                  key={fac.id}
                  className={`fac-item saas-card-hover ${
                    selectedFac.includes(fac.id) ? "active" : ""
                  }`}
                  onClick={() => toggleFacility(fac.id)}
                  style={{ animation: `saas-stagger-in ${0.4 + index * 0.1}s var(--primary-ease) forwards` }}
                >
                  <div className="fac-icon">{fac.icon}</div>
                  <div className="fac-info">
                    <span className="fac-name">{fac.name}</span>
                    <span className="fac-price">
                      {fac.price === 0 ? "Free" : `₹${fac.price}`}
                    </span>
                  </div>
                  <div className="fac-checkbox">
                    <div
                      className={`checkbox-box ${
                        selectedFac.includes(fac.id) ? "checked" : ""
                      }`}
                    >
                      {selectedFac.includes(fac.id) && "✓"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="booking-footer">
          <div className="price-breakdown">
            <div className="price-row">
              <span>Room Total ({packageNights} nights):</span>
              <span>₹{roomTotal}</span>
            </div>
            <div className="price-row">
              <span>Facilities Total:</span>
              <span>₹{facilityTotal}</span>
            </div>
            <div className="price-row">
              <span>Service Charges:</span>
              <span>₹{serviceCharge}</span>
            </div>
            <div className="price-row grand-total">
              <span>Grand Total:</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>
          <button className="booking-confirm-btn" onClick={handleBooking}>
            Confirm & Reserve
          </button>
        </footer>
      </div>
    </div>
  );
}
