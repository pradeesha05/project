import { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import "../RoomPage.css"; 

export default function RoomPage() {
  const { hotelName, districtName } = useParams();
  const decodedHotelName = decodeURIComponent(hotelName);
  const navigate = useNavigate();
  const location = useLocation();
  const [showNearby, setShowNearby] = useState(false);

  const nearbyAmenities = {
    bekal: {
      petrol: ["HP Petrol Pump, Bekal", "Bharat Petroleum, Pallikkara"],
      ev: ["KSEB EV Charging Station, Kanhangad"],
      food: ["Vayaloram Restaurant", "Bekal Drive-In Hotel"],
      shopping: ["Kanhangad Shopping Mall", "Bekal Handloom Center"]
    },
    theyyam: {
      petrol: ["Indian Oil, Kannur", "HP Petrol Pump, Thalassery"],
      ev: ["Tata Power EZ Charge, Kannur"],
      food: ["Odhens Hotel", "Sahib's Grill Kitchen"],
      shopping: ["Capitol Mall", "Thalassery Market"]
    },
    default: {
      petrol: ["Indian Oil Station Nearby", "Bharat Petroleum Station"],
      ev: ["KSEB EV Charging Point (5km)"],
      food: ["Local South Indian Cafe", "Heritage Family Restaurant"],
      shopping: ["Local Handicraft Emporium", "General Shopping Complex"]
    }
  };

  const getNearbyData = () => {
    // Try to find amenities for the first activity selected, or default
    const firstAct = (activitiesParam.split(',')[0])?.toLowerCase();
    return nearbyAmenities[firstAct] || nearbyAmenities.default;
  };

  const queryParams = new URLSearchParams(location.search);
  const hidFromUrl = queryParams.get("hid");
  const storedHid = sessionStorage.getItem("currentHid");
  const hid = (hidFromUrl && hidFromUrl !== "null" && hidFromUrl !== "undefined") ? hidFromUrl : storedHid;
  
  console.log("RoomPage HID Resolution - URL:", hidFromUrl, "Stored:", storedHid, "Final:", hid);
  
  if (hid && hid !== "null") {
    sessionStorage.setItem("currentHid", hid);
  }

  const basePrice = parseInt(queryParams.get("basePrice") || "5000") || 5000;
  const budget = parseInt(queryParams.get("budget") || "999999") || 999999;
  const days = parseInt(queryParams.get("days") || "1") || 1;
  const nightsParam = queryParams.get("nights");
  const nights = (nightsParam && !isNaN(parseInt(nightsParam))) ? parseInt(nightsParam) : (days > 1 ? days - 1 : 1);
  const adults = parseInt(queryParams.get("adults") || "1") || 1;
  const kids = parseInt(queryParams.get("kids") || "0") || 0;
  const startDate = queryParams.get("startDate") || "";
  const activitiesParam = queryParams.get("activities") || "";

  // Minimum rooms required based on 2 adults per room
  const minRoomsRequired = Math.ceil(adults / 2);

  const hotelRoomsData = {
    "Taj Bekal Resort & Spa": [
      { type: "Deluxe Garden View Room", description: "Spacious room with garden views.", bed: "1 King Size Bed", price: 15000, image: "https://q-xx.bstatic.com/xdata/images/hotel/max500/164572172.jpg?k=628940e359052502f62980bd19bf91ca1266f30b0ec6f613b5c5085b785f3f73&o=", rating: "4.6" },
      { type: "Luxury Lagoon Villa", description: "Private villa with lagoon access.", bed: "1 King Size Bed + Private Sit-out", price: 25000, image: "https://q-xx.bstatic.com/xdata/images/hotel/max500/6772107.jpg?k=79f47d0f22c989c615ae799585b8a720bc72a956ac978d22f11637b6a87f7a80&o=", rating: "4.8" },
      { type: "Premium Terrace Suite", description: "Panoramic views from a private terrace.", bed: "1 King Size Bed", price: 35000, image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800", rating: "4.9" }
    ],
    "City Lodge Kasaragod": [
        { type: "Economy Single Room", description: "Compact and functional.", bed: "1 Single Bed", price: 800, image: "https://images.unsplash.com/photo-1555854811-82242721472c?w=800", rating: "3.2" },
        { type: "Standard Double Room", description: "Basic comfort for two.", bed: "1 Double Bed", price: 1200, image: "https://images.unsplash.com/photo-1512918766671-ad65079620da?w=800", rating: "3.5" },
        { type: "Deluxe AC Room", description: "Air-conditioned comfort with better amenities.", bed: "1 Double Bed", price: 2200, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800", rating: "3.8" }
    ],
    "Bekal Village Homestay": [
        { type: "Standard Room", description: "Simple and clean.", bed: "1 Double Bed", price: 2500, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800", rating: "4.5" },
        { type: "Deluxe Family Room", description: "Perfect for families.", bed: "2 Double Beds", price: 4500, image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800", rating: "4.7" },
        { type: "Garden Cottage", description: "Detached cottage surrounded by greenery.", bed: "1 Queen Bed", price: 3800, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800", rating: "4.6" }
    ]
  };

  const getDynamicRooms = () => {
    // If we have explicit hardcoded data for this hotel, use it
    if (hotelRoomsData[decodedHotelName]) return hotelRoomsData[decodedHotelName];

    // Otherwise generate unique room names based on the hotel name to ensure diversity
    const themes = ["Royal", "Eco", "Heritage", "Modern", "Premium", "Budget", "Ocean", "Forest", "Mountain", "Hillside"];
    const theme = themes[decodedHotelName.length % themes.length];

    return [
        { 
            type: `${theme} Standard Room`, 
            price: basePrice, 
            description: `Comfortable ${theme.toLowerCase()} themed stay with essential amenities.`, 
            image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800", 
            bed: "1 Queen Size Bed", 
            rating: "4.2" 
        },
        { 
            type: `${theme} Deluxe Wing`, 
            price: Math.round(basePrice * 1.5), 
            description: `Spacious ${theme.toLowerCase()} wing with upgraded interiors and views.`, 
            image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800", 
            bed: "1 King Size Bed", 
            rating: "4.5" 
        },
        { 
            type: `${theme} Executive Suite`, 
            price: Math.round(basePrice * 2.5), 
            description: `The ultimate ${theme.toLowerCase()} luxury experience with premium service.`, 
            image: "https://images.unsplash.com/photo-1582719478250-c89cae4df85b?w=800", 
            bed: "1 King Size Bed + Living Area", 
            rating: "4.9" 
        },
        { 
            type: `${theme} Premium Suite`, 
            price: Math.round(basePrice * 2.2), 
            description: `Breathtaking ${theme.toLowerCase()} views with ultimate comfort.`, 
            image: "https://images.trvl-media.com/lodging/34000000/33630000/33624800/33624726/530186e6.jpg", 
            bed: "1 King Size Bed + Living Area", 
            rating: "4.8" 
        }
    ];
  };

  const allRooms = getDynamicRooms();
  
  const [roomCounts, setRoomCounts] = useState(
    allRooms.reduce((acc, room) => ({ ...acc, [room.type]: minRoomsRequired }), {})
  );
  const [showExceedModal, setShowExceedModal] = useState(null);
  const [showNoRoomBudgetModal, setShowNoRoomBudgetModal] = useState(false);

  useEffect(() => {
    // Check if any room type is within budget for the total nights
    const anyRoomWithinBudget = allRooms.some(r => (r.price * minRoomsRequired * nights) <= budget);
    if (!anyRoomWithinBudget && budget && budget !== 999999 && !showNoRoomBudgetModal) {
        setShowNoRoomBudgetModal(true);
    }
  }, [allRooms, budget, nights, minRoomsRequired]);

  const updateCount = (room, delta) => {
    const currentCount = roomCounts[room.type] || minRoomsRequired;
    const newCount = Math.max(minRoomsRequired, currentCount + delta);
    const newTotalPrice = room.price * newCount * nights;

    if (delta > 0 && newTotalPrice > budget) {
        setShowExceedModal({
            room: room,
            delta: delta,
            name: room.type,
            price: room.price,
            excess: newTotalPrice - budget,
            potentialTotal: newTotalPrice
        });
        return;
    }

    setRoomCounts(prev => ({
      ...prev,
      [room.type]: newCount
    }));
  };

  const handleRoomProceedAnyway = () => {
    if (showExceedModal) {
      if (showExceedModal.isReservation) {
        // Force reservation
        completeReservation(showExceedModal.room);
      } else {
        // Force count update
        const currentCount = roomCounts[showExceedModal.room.type] || minRoomsRequired;
        setRoomCounts(prev => ({
          ...prev,
          [showExceedModal.room.type]: currentCount + showExceedModal.delta
        }));
      }
      setShowExceedModal(null);
    }
  };

  const handleReserveRoom = async (room) => {
    const count = roomCounts[room.type];
    const totalPrice = room.price * count;
    const grandTotalStay = totalPrice * nights;

    if (grandTotalStay > budget) {
        setShowExceedModal({
            room: room,
            isReservation: true,
            name: room.type,
            price: room.price,
            excess: grandTotalStay - budget,
            potentialTotal: grandTotalStay
        });
        return;
    }
    
    await completeReservation(room);
  };

  const completeReservation = async (room) => {
    const count = roomCounts[room.type];
    try {
      console.log("Ensuring hotel registration for HID:", hid);
      
      // 1. Ensure hotel exists in database (Satisfies Foreign Key)
      await fetch("http://127.0.0.1:5000/bookHotel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hid: hid,
          district: districtName || "Other",
          hotelName: decodedHotelName
        }),
      });

      // 2. Now reserve the room
      console.log("Reserving room. HID:", hid);
      const response = await fetch("http://127.0.0.1:5000/reserveRoom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hid: hid,
          roomType: room.type,
          price: room.price * count
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Room reservation saved:", data);
        const rid = data.rid; // Get RID from response
        navigate(`/booking/${encodeURIComponent(decodedHotelName)}/${encodeURIComponent(room.type)}?price=${room.price * count}&hid=${hid}&rid=${rid}&budget=${budget}&days=${days}&nights=${nights}&adults=${adults}&kids=${kids}&startDate=${startDate}&activities=${activitiesParam}&roomCount=${count}`);
      } else {
        const errorData = await response.json();
        alert("Error saving reservation: " + (errorData.error || errorData.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Error reserving room:", error);
      alert("Error: Could not connect to server.");
    }
  };

  // Static Nearby Data logic
  const currentNearby = {
    food: [
      { name: "Ocean Grill", desc: "Premium seafood with a view" },
      { name: "Malabar Cafe", desc: "Traditional Kerala delicacies" }
    ],
    landmarks: ["Ancient Lighthouse", "Private Beach Cove", "Fisherman's Village"],
    transport: {
      petrol: ["HP Petrol - 2km", "Bharat Petroleum - 4.5km"],
      ev: ["Tata Power EV - 1km", "KSEB Charging - 3km"]
    },
    essentials: ["City Hospital (24/7)", "Medical Plus Pharmacy", "ATM - SBI/HDFC"]
  };

  return (
    <div className="luxury-wrapper saas-entrance">
      {showNoRoomBudgetModal && (
        <div className="nearby-modal-overlay" onClick={() => setShowNoRoomBudgetModal(false)}>
            <div className="nearby-modal exceed-modal" onClick={e => e.stopPropagation()} style={{maxWidth: '480px', borderTop: '6px solid #ef4444', overflow: 'hidden', maxHeight: 'fit-content', padding: '2rem'}}>
                <div className="modal-header" style={{marginBottom: '1.5rem'}}>
                    <p className="modal-kicker" style={{color: '#ef4444', marginBottom: '0.2rem'}}>Budget Warning</p>
                    <h2 className="modal-title" style={{fontSize: '1.75rem', marginBottom: '0'}}>No Rooms Fit Budget</h2>
                </div>
                <div className="exceed-content">
                    <p style={{color: '#475569', lineHeight: '1.5', marginBottom: '1.25rem', fontSize: '0.95rem'}}>
                        None of the rooms at <strong>{decodedHotelName}</strong> fit within your budget of <strong>₹{budget}</strong> for <strong>{nights} night(s)</strong> and <strong>{minRoomsRequired} room(s)</strong>.
                    </p>
                    <p className="ai-suggestion-note" style={{fontSize: '0.8rem', color: '#0d9488', fontStyle: 'italic', marginTop: '1.25rem', background: '#f0fdfa', padding: '0.8rem', borderRadius: '10px', borderLeft: '3px solid #0d9488'}}>
                        Tip: Try selecting a different hotel or adjusting your budget in the planner.
                    </p>
                </div>
                <button className="reserve-btn" style={{marginTop: '1.5rem', width: '100%', padding: '0.8rem'}} onClick={() => {setShowNoRoomBudgetModal(false); navigate(-1);}}>Go Back</button>
            </div>
        </div>
      )}
      {showNearby && (
        <div className="nearby-modal-overlay" onClick={() => setShowNearby(false)}>
          <div className="explore-modal" onClick={e => e.stopPropagation()} style={{background: 'white', padding: '2.5rem', borderRadius: '24px', maxWidth: '900px', width: '95%', maxHeight: '85vh', overflowY: 'auto', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'}}>
            <div className="modal-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '1rem'}}>
              <h3 style={{margin: 0, fontSize: '1.75rem', color: '#0f172a', fontWeight: 800}}>Nearby {decodedHotelName}</h3>
              <button className="close-modal" onClick={() => setShowNearby(false)} style={{fontSize: '2.5rem', border: 'none', background: 'none', cursor: 'pointer', color: '#94a3b8', lineHeight: 1}}>&times;</button>
            </div>
            <div className="modal-body">
              {(() => {
                const amenities = getNearbyData();
                return (
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem'}}>
                    <div className="amenity-section">
                      <h4 style={{color: '#0d9488', marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.6rem'}}>⛽ Petrol Stations</h4>
                      <ul style={{listStyle: 'none', padding: 0, margin: 0}}>{amenities.petrol.map((p, i) => <li key={i} style={{padding: '1rem', background: '#f8fafc', marginBottom: '0.6rem', borderRadius: '12px', border: '1px solid #e2e8f0', color: '#334155', fontWeight: 500}}>{p}</li>)}</ul>
                    </div>
                    <div className="amenity-section">
                      <h4 style={{color: '#0d9488', marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.6rem'}}>🔌 EV Charging</h4>
                      <ul style={{listStyle: 'none', padding: 0, margin: 0}}>{amenities.ev.map((p, i) => <li key={i} style={{padding: '1rem', background: '#f8fafc', marginBottom: '0.6rem', borderRadius: '12px', border: '1px solid #e2e8f0', color: '#334155', fontWeight: 500}}>{p}</li>)}</ul>
                    </div>
                    <div className="amenity-section">
                      <h4 style={{color: '#0d9488', marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.6rem'}}>🍲 Famous Food Spots</h4>
                      <ul style={{listStyle: 'none', padding: 0, margin: 0}}>{amenities.food.map((p, i) => <li key={i} style={{padding: '1rem', background: '#f8fafc', marginBottom: '0.6rem', borderRadius: '12px', border: '1px solid #e2e8f0', color: '#334155', fontWeight: 500}}>{p}</li>)}</ul>
                    </div>
                    <div className="amenity-section">
                      <h4 style={{color: '#0d9488', marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.6rem'}}>🛍️ Shopping Complexes</h4>
                      <ul style={{listStyle: 'none', padding: 0, margin: 0}}>{amenities.shopping.map((p, i) => <li key={i} style={{padding: '1rem', background: '#f8fafc', marginBottom: '0.6rem', borderRadius: '12px', border: '1px solid #e2e8f0', color: '#334155', fontWeight: 500}}>{p}</li>)}</ul>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}

      {showExceedModal && (
        <div className="nearby-modal-overlay" onClick={() => setShowExceedModal(null)}>
            <div className="nearby-modal exceed-modal" onClick={e => e.stopPropagation()} style={{maxWidth: '480px', borderTop: '6px solid #ef4444', overflow: 'hidden', maxHeight: 'fit-content', padding: '2rem'}}>
                <div className="modal-header" style={{marginBottom: '1.5rem'}}>
                    <p className="modal-kicker" style={{color: '#ef4444', marginBottom: '0.2rem'}}>Budget Warning</p>
                    <h2 className="modal-title" style={{fontSize: '1.75rem', marginBottom: '0'}}>Limit Reached</h2>
                </div>
                <div className="exceed-content">
                    <p style={{color: '#475569', lineHeight: '1.5', marginBottom: '1.25rem', fontSize: '0.95rem'}}>
                        Adding more <strong>{showExceedModal.name}s</strong> will exceed your allocated budget by <strong>₹{showExceedModal.excess}</strong>.
                    </p>
                    <div className="budget-comparison" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: '#f8fafc', padding: '1.25rem', borderRadius: '12px'}}>
                        <div className="budget-item">
                            <span style={{fontSize: '0.65rem', textTransform: 'uppercase', color: '#94a3b8', fontWeight: '700'}}>Your Budget</span>
                            <strong style={{fontSize: '1.1rem', color: '#1a1a1a'}}>₹{budget}</strong>
                        </div>
                        <div className="budget-item">
                            <span style={{fontSize: '0.65rem', textTransform: 'uppercase', color: '#94a3b8', fontWeight: '700'}}>Required</span>
                            <strong style={{fontSize: '1.1rem', color: '#ef4444'}}>₹{showExceedModal.potentialTotal}</strong>
                        </div>
                    </div>
                    <p className="ai-suggestion-note" style={{fontSize: '0.8rem', color: '#0d9488', fontStyle: 'italic', marginTop: '1.25rem', background: '#f0fdfa', padding: '0.8rem', borderRadius: '10px', borderLeft: '3px solid #0d9488'}}>
                        Tip: Try a different room type or adjust your planner preferences.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button className="reserve-btn" style={{ flex: 1, background: '#64748b' }} onClick={() => setShowExceedModal(null)}>
                    Got it
                  </button>
                  <button className="reserve-btn" style={{ flex: 1 }} onClick={handleRoomProceedAnyway}>
                    Proceed Anyway
                  </button>
                </div>
            </div>
        </div>
      )}

      <header className="room-header">
        <button className="room-back-btn" onClick={() => navigate(-1)}>{"< Back to Hotels"}</button>
        <div className="header-main">
          <div className="header-text">
            <p className="room-kicker">Step 3: Personalized Selection</p>
            <h1>{decodedHotelName}</h1>
            <p>Select your rooms (Min {minRoomsRequired} room(s) required for {adults} adults)</p>
          </div>
          <button className="explore-nearby-btn" onClick={() => setShowNearby(true)}>Explore Nearby 📍</button>
        </div>
      </header>

      <main className="room-grid">
        {allRooms.map((room, index) => (
          <article 
            key={index} 
            className="room-card small saas-card-hover"
            style={{ animation: `saas-fade-in-up ${0.4 + index * 0.1}s var(--primary-ease) forwards` }}
          >
            <img src={room.image} alt={room.type} />
            <div className="room-info">
              <div className="room-title-row">
                <h4>{room.type}</h4>
                <span className="rating">{room.rating} ★</span>
              </div>
              <p className="room-desc-text">{room.description}</p>
              <div className="room-meta-info">
                <span>{room.bed}</span>
                <span>Max 2 Adults / Room</span>
              </div>
              
              <div className="room-actions-wrapper">
                <div className="room-quantity-selector">
                  <button onClick={() => updateCount(room, -1)} className="qty-btn">-</button>
                  <span className="qty-val">{roomCounts[room.type] || minRoomsRequired} Room(s)</span>
                  <button onClick={() => updateCount(room, 1)} className="qty-btn">+</button>
                </div>
                
                <div className="price-tag">
                    <span className="price-val">₹{room.price * (roomCounts[room.type] || minRoomsRequired)}</span>
                    <span className="price-unit">Total for {roomCounts[room.type] || minRoomsRequired} Room(s)</span>
                </div>
                <button className="reserve-btn" onClick={() => handleReserveRoom(room)}>
                  Reserve Room
                </button>
              </div>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}
