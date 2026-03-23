import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../PaymentPage.css";

export default function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  
  const amount = queryParams.get("amount") || "0";
  const hotelName = queryParams.get("hotelName");
  const roomType = queryParams.get("roomType");
  const days = queryParams.get("days");
  const nights = queryParams.get("nights");
  const adults = queryParams.get("adults");
  const kids = queryParams.get("kids");
  const startDate = queryParams.get("startDate");
  const activities = queryParams.get("activities");
  const facilities = queryParams.get("facilities");

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const saveBookingToHistory = () => {
    const userName = sessionStorage.getItem("userName") || "Guest";
    const newBooking = {
      id: Date.now(),
      userName,
      hotelName: decodeURIComponent(hotelName || ""),
      roomType: decodeURIComponent(roomType || ""),
      days,
      nights,
      adults,
      kids,
      startDate,
      activities: activities ? activities.split(',') : [],
      facilities: facilities ? JSON.parse(decodeURIComponent(facilities)) : [],
      amount,
      date: new Date().toLocaleString()
    };

    const existingHistory = JSON.parse(localStorage.getItem("bookingHistory") || "[]");
    localStorage.setItem("bookingHistory", JSON.stringify([newBooking, ...existingHistory]));
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!cardName || !cardNumber || !expiry || !cvv) {
      alert("Please fill in all card details.");
      return;
    }

    // Use queryParams defined at the top or re-parse
    const currentParams = new URLSearchParams(window.location.search);
    const hidFromUrl = currentParams.get("hid");
    const payAmount = currentParams.get("amount") || amount;
    
    // Robust fallback to sessionStorage
    const hid = (hidFromUrl && hidFromUrl !== "null") ? hidFromUrl : sessionStorage.getItem("currentHid");

    console.log("Payment Attempt - HID Source (Url):", hidFromUrl, "HID Source (Session):", sessionStorage.getItem("currentHid"), "Final HID:", hid, "Amount:", payAmount);

    if (!hid || hid === "null" || !payAmount || payAmount === "0") {
      alert(`Error: Critical payment data missing. HID: ${hid}, Amount: ${payAmount}. Please try again from the rooms page.`);
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      const response = await fetch("http://127.0.0.1:5000/savePayment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hid: hid,
          price: parseFloat(payAmount),
          status: "successful"
        }),
      });

      const data = await response.json();

      if (response.ok) {
        saveBookingToHistory();
        setIsProcessing(false);
        setIsSuccess(true);
      } else {
        alert("Payment processing error: " + (data.message || "Unknown error"));
        setIsProcessing(false);
      }
    } catch (error) {
      console.error("Error saving payment:", error);
      alert("Error connecting to server to save payment.");
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="payment-page-container success-state">
        <div className="payment-card success-card">
          <div className="success-icon">✅</div>
          <h1>Payment Successful!</h1>
          <p>Your booking has been confirmed. Thank you for choosing us.</p>
          <div className="success-actions" style={{display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem'}}>
            <button className="back-home-btn" style={{
                background: '#64748b',
                color: 'white',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '999px',
                fontWeight: '700',
                cursor: 'pointer'
            }} onClick={() => navigate("/")}>Go Home</button>
            <button className="history-btn" style={{
                background: '#0d9488',
                color: 'white',
                border: 'none',
                padding: '1rem 2rem',
                borderRadius: '999px',
                fontWeight: '700',
                cursor: 'pointer'
            }} onClick={() => navigate("/history")}>View History</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page-container">
      <div className="payment-card">
        <header className="payment-header">
          <button className="pay-back-btn" onClick={() => navigate(-1)}>← Back</button>
          <h1>Payment</h1>
          <p className="amount-display">Total to Pay: <span>₹{parseInt(amount).toLocaleString()}</span></p>
        </header>

        <form className="payment-form" onSubmit={handlePayment}>
          <div className="pay-input-group">
            <label>Name on Card</label>
            <input 
              type="text" 
              placeholder="Full Name" 
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              required
            />
          </div>

          <div className="pay-input-group">
            <label>Card Number</label>
            <input 
              type="text" 
              placeholder="0000 0000 0000 0000" 
              maxLength="16"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
              required
            />
          </div>

          <div className="pay-row">
            <div className="pay-input-group">
              <label>Expiry Date</label>
              <input 
                type="text" 
                placeholder="MM/YY" 
                maxLength="5"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                required
              />
            </div>
            <div className="pay-input-group">
              <label>CVV</label>
              <input 
                type="password" 
                placeholder="***" 
                maxLength="3"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                required
              />
            </div>
          </div>

          <button className={`pay-submit-btn ${isProcessing ? 'loading' : ''}`} type="submit" disabled={isProcessing}>
            {isProcessing ? "Processing..." : `Pay ₹${parseInt(amount).toLocaleString()}`}
          </button>
        </form>

        <footer className="payment-footer">
          <p>🔒 SSL Encrypted & Secure Connection</p>
        </footer>
      </div>
    </div>
  );
}
