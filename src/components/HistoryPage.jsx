import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HistoryPage.css";

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const currentUser = sessionStorage.getItem("userName");
    const savedHistory = JSON.parse(localStorage.getItem("bookingHistory") || "[]");
    
    // Filter history to only show bookings for the logged-in user
    const userHistory = savedHistory.filter(booking => booking.userName === currentUser);
    setHistory(userHistory);
  }, []);

  return (
    <div className="history-page-container saas-entrance">
      <div className="history-shell">
        <header className="history-header">
          <button className="back-btn" onClick={() => navigate("/")}>← Home</button>
          <div className="title-group">
            <p className="history-kicker">My Bookings</p>
            <h1>Trip History</h1>
          </div>
        </header>

        <main className="history-list">
          {history.length > 0 ? (
            history.map((booking) => (
              <div key={booking.id} className="history-card saas-card-hover">
                <div className="history-card-header">
                  <div className="hotel-title">
                    <h2>{booking.hotelName}</h2>
                    <p className="room-type">{booking.roomType}</p>
                  </div>
                  <div className="booking-date">
                    <span>Booked on</span>
                    <strong>{booking.date.split(',')[0]}</strong>
                  </div>
                </div>

                <div className="history-details-grid">
                  <div className="detail-item">
                    <label>Guest</label>
                    <span>{booking.userName}</span>
                  </div>
                  <div className="detail-item">
                    <label>Duration</label>
                    <span>{booking.days} Days / {booking.nights} Nights</span>
                  </div>
                  <div className="detail-item">
                    <label>Travelers</label>
                    <span>{booking.adults} Adults, {booking.kids} Kids</span>
                  </div>
                  <div className="detail-item">
                    <label>Start Date</label>
                    <span>{booking.startDate || "Not set"}</span>
                  </div>
                </div>

                <div className="history-selections">
                  <div className="selection-group">
                    <label>Activities Chosen</label>
                    <div className="tag-cloud">
                      {booking.activities.length > 0 ? (
                        booking.activities.map((act, i) => (
                          <span key={i} className="history-tag activity">{act}</span>
                        ))
                      ) : (
                        <span className="no-data">No specific activities selected</span>
                      )}
                    </div>
                  </div>

                  <div className="selection-group">
                    <label>Facilities Added</label>
                    <div className="tag-cloud">
                      {booking.facilities.length > 0 ? (
                        booking.facilities.map((fac, i) => (
                          <span key={i} className="history-tag facility">{fac.icon} {fac.name}</span>
                        ))
                      ) : (
                        <span className="no-data">Only standard facilities</span>
                      )}
                    </div>
                  </div>
                </div>

                <footer className="history-card-footer">
                  <div className="total-paid">
                    <label>Total Amount Paid</label>
                    <strong>₹{parseInt(booking.amount).toLocaleString()}</strong>
                  </div>
                  <div className="status-badge">Confirmed</div>
                </footer>
              </div>
            ))
          ) : (
            <div className="no-history">
              <div className="empty-icon">📭</div>
              <h2>No Bookings Found</h2>
              <p>You haven't made any bookings yet. Start planning your dream trip to Kerala!</p>
              <button className="plan-now-btn" onClick={() => navigate("/")}>Plan a Trip Now</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
