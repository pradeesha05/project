import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./SearchResults.css";

export default function SearchResults() {
  const [results, setResults] = useState({ destinations: [], hotels: [] });
  const [loading, setLoading] = useState(true);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get("q") || "";

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://127.0.0.1:5000/search?q=${encodeURIComponent(query)}`);
        if (response.ok) {
          const data = await response.json();
          setResults(data);
        }
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (query) {
      fetchResults();
    } else {
      setLoading(false);
    }
  }, [query]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [days, setDays] = useState("");
  const [nights, setNights] = useState("");
  const [adults, setAdults] = useState("1");
  const [kids, setKids] = useState("0");
  const [startDate, setStartDate] = useState("");

  const handleDestinationClick = (name) => {
    setSelectedDestination(name);
    setIsModalOpen(true);
  };

  const handlePlanTripInModal = () => {
    if (!days || !nights || !startDate) {
      alert("Please provide all travel details to personalize your package.");
      return;
    }
    setIsModalOpen(false);
    navigate(`/district/${encodeURIComponent(selectedDestination)}?days=${days}&nights=${nights}&adults=${adults}&kids=${kids}&startDate=${startDate}`);
  };

  const handleHotelClick = async (hotel) => {
    if (selectedHotel?.HID === hotel.HID) {
      setSelectedHotel(null);
      setRooms([]);
      return;
    }

    setSelectedHotel(hotel);
    setRoomsLoading(true);
    try {
      const response = await fetch(`http://127.0.0.1:5000/hotel/${hotel.HID}/rooms`);
      if (response.ok) {
        const data = await response.json();
        setRooms(data);
      }
    } catch (error) {
      console.error("Error fetching rooms:", error);
    } finally {
      setRoomsLoading(false);
    }
  };

  return (
    <div className="search-results-page saas-entrance">
      <header className="search-header">
        <button className="back-btn" onClick={() => navigate(-1)}>{"< Back"}</button>
        <h1>Search Results for "{query}"</h1>
      </header>

      {loading ? (
        <div className="loading-container">
          <div className="shimmer-card"></div>
          <div className="shimmer-card"></div>
        </div>
      ) : (
        <div className="results-container">
          <section className="results-section">
            <h2>Destinations ({results.destinations.length})</h2>
            <div className="results-grid">
              {results.destinations.length > 0 ? (
                results.destinations.map((dest) => (
                  <div key={dest.DID} className="result-card saas-card-hover" onClick={() => handleDestinationClick(dest.Name)}>
                    <div className="result-info">
                      <h3>{dest.Name}</h3>
                      <p>District in Kerala</p>
                      <button className="view-btn">Explore</button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="no-results">No destinations found matching your search.</p>
              )}
            </div>
          </section>

          <section className="results-section">
            <h2>Hotels ({results.hotels.length})</h2>
            <div className="results-grid">
              {results.hotels.length > 0 ? (
                results.hotels.map((hotel) => (
                  <div key={hotel.HID} className="hotel-result-wrapper">
                    <div 
                      className={`result-card saas-card-hover ${selectedHotel?.HID === hotel.HID ? 'active-hotel' : ''}`} 
                      onClick={() => handleHotelClick(hotel)}
                    >
                      <div className="result-info">
                        <h3>{hotel.Name}</h3>
                        <p>{hotel.DestinationName || 'Kerala'}</p>
                        <button className="view-btn">
                          {selectedHotel?.HID === hotel.HID ? 'Hide Details' : 'View Details'}
                        </button>
                      </div>
                    </div>
                    
                    {selectedHotel?.HID === hotel.HID && (
                      <div className="hotel-details-dropdown saas-fade-in">
                        <h4>Available Rooms at {hotel.Name}</h4>
                        {roomsLoading ? (
                          <p>Loading rooms...</p>
                        ) : rooms.length > 0 ? (
                          <div className="rooms-list">
                            {rooms.map((room) => (
                              <div key={room.RID} className="room-item">
                                <div className="room-type">{room.Type}</div>
                                <div className="room-price">₹{room.Price} / night</div>
                                <button 
                                  className="book-now-btn"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    navigate(`/booking/${encodeURIComponent(hotel.Name)}/${encodeURIComponent(room.Type)}?hid=${hotel.HID}`);
                                  }}
                                >
                                  Book Now
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p>No rooms found for this hotel.</p>
                        )}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <p className="no-results">No hotels found matching your search.</p>
              )}
            </div>
          </section>
        </div>
      )}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content saas-fade-in-up">
            <div className="modal-header">
              <h2>Plan Your Trip to {selectedDestination}</h2>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="planner-row">
                <div className="input-group">
                  <label>Start Date <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="date" 
                    value={startDate} 
                    onChange={(e) => setStartDate(e.target.value)}
                    className="planner-input"
                  />
                </div>
                <div className="input-group">
                  <label>Days <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="number" 
                    placeholder="e.g. 3" 
                    value={days} 
                    onChange={(e) => setDays(e.target.value)}
                    className="planner-input"
                    min="1"
                  />
                </div>
                <div className="input-group">
                  <label>Nights <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="number" 
                    placeholder="e.g. 2" 
                    value={nights} 
                    onChange={(e) => setNights(e.target.value)}
                    className="planner-input"
                    min="0"
                  />
                </div>
              </div>
              <div className="planner-row">
                <div className="input-group">
                  <label>Adults</label>
                  <input 
                    type="number" 
                    value={adults} 
                    onChange={(e) => setAdults(e.target.value)}
                    className="planner-input"
                    min="1"
                  />
                </div>
                <div className="input-group">
                  <label>Kids</label>
                  <input 
                    type="number" 
                    value={kids} 
                    onChange={(e) => setKids(e.target.value)}
                    className="planner-input"
                    min="0"
                  />
                </div>
              </div>
              <button className="plan-trip-btn saas-card-hover" onClick={handlePlanTripInModal}>
                Start Planning
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
