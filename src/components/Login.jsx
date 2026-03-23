import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../auth.css";
import "../destinations.css";

export default function AuthAndDestinations() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return sessionStorage.getItem("isLoggedIn") === "true";
  });
  const [isLogin, setIsLogin] = useState(true);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [dob, setDob] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const destinations = [
    {
      id: 1,
      name: "Kasaragod",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
    },
    {
      id: 2,
      name: "Kannur",
      image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800",
    },
    {
      id: 3,
      name: "Kozhikode",
      image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=800",
    },
    {
      id: 4,
      name: "Wayanad",
      image: "https://images.unsplash.com/photo-1582142306909-195724d339c4?w=800",
    },
    {
      id: 5,
      name: "Malappuram",
      image: "https://images.unsplash.com/photo-1634300310635-6aa090499001?w=800",
    },
    {
      id: 6,
      name: "Palakkad",
      image: "https://images.unsplash.com/photo-1623944889288-cd147dbb517c?w=800",
    },
    {
      id: 7,
      name: "Thrissur",
      image: "https://images.unsplash.com/photo-1635345647000-099009900990?w=800",
    },
    {
      id: 8,
      name: "Ernakulam",
      image: "https://images.unsplash.com/photo-1589982847851-d8f637aa66ec?w=800",
    },
    {
      id: 9,
      name: "Idukki",
      image: "https://images.unsplash.com/photo-1593693397690-362ae9666ec2?w=800",
    },
    {
      id: 10,
      name: "Kottayam",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
    },
    {
      id: 11,
      name: "Alappuzha",
      image: "https://images.unsplash.com/photo-1593693411515-c202e9742836?w=800",
    },
    {
      id: 12,
      name: "Pathanamthitta",
      image: "https://images.unsplash.com/photo-1635345647000-099009900990?w=800",
    },
    {
      id: 13,
      name: "Kollam",
      image: "https://images.unsplash.com/photo-1616509091215-5743da7e369c?w=800",
    },
    {
      id: 14,
      name: "Thiruvananthapuram",
      image: "https://images.unsplash.com/photo-1548013146-72479768bbf4?w=800",
    },
  ];

  const sendData = async () => {
    if (!isLogin && password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const url = isLogin
      ? "http://127.0.0.1:5000/login"
      : "http://127.0.0.1:5000/register";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isLogin
            ? { username, password }
            : { username, password, email, phone, address, dob }
        ),
      });

      if (res.ok) {
        const result = await res.json();
        if (isLogin) {
          sessionStorage.setItem("isLoggedIn", "true");
          sessionStorage.setItem("userName", result.user || username);
          setIsLoggedIn(true);
          alert("Login successful");
        } else {
          setIsLogin(true);
          alert("Registered successfully");
        }
      } else {
        alert("Invalid credentials or user already exists");
      }
    } catch {
      alert("Backend not running");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/");
  };

  const [selectedDest, setSelectedDest] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");
  const [nights, setNights] = useState("");
  const [adults, setAdults] = useState("1");
  const [kids, setKids] = useState("0");
  const [startDate, setStartDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search-results?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handlePlanTrip = () => {
    if (!selectedDest) {
      alert("Please select a destination.");
      return;
    }
    if (!budget || !days || !nights || !startDate) {
      alert("Please provide all travel details to personalize your package.");
      return;
    }
    navigate(`/district/${selectedDest}?budget=${budget}&days=${days}&nights=${nights}&adults=${adults}&kids=${kids}&startDate=${startDate}`);
  };

  if (location.pathname.startsWith("/district/")) {
    return null;
  }

  if (isLoggedIn) {
    return (
      <div className="destinations-page saas-entrance">
        <div className="destinations-shell">
          <header className="destinations-topbar">
            <div>
              <p className="destinations-kicker" style={{ animation: 'saas-stagger-in 0.5s var(--primary-ease) forwards' }}>Personalized Travel Planning</p>
              <h1 className="destinations-title" style={{ animation: 'saas-stagger-in 0.6s var(--primary-ease) forwards' }}>Design Your Custom Package</h1>
            </div>
            
            <div className="search-bar-container" style={{ animation: 'saas-stagger-in 0.7s var(--primary-ease) forwards' }}>
              <form onSubmit={handleSearch} className="header-search-form">
                <input 
                  type="text" 
                  placeholder="Search destinations or hotels..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="header-search-input"
                />
                <button type="submit" className="header-search-btn">🔍</button>
              </form>
            </div>

            <button onClick={handleLogout} className="logout-btn saas-card-hover">
              Logout
            </button>
          </header>

          <div className="planner-container">
            <div className="planner-form" style={{ animation: 'saas-fade-in-up 1s var(--primary-ease) forwards' }}>
              <div className="planner-row">
                <div className="input-group" style={{ animation: 'saas-stagger-in 0.7s var(--primary-ease) forwards' }}>
                  <label>Select Destination <span style={{ color: 'red' }}>*</span></label>
                  <select 
                    value={selectedDest} 
                    onChange={(e) => setSelectedDest(e.target.value)}
                    className="planner-input"
                  >
                    <option value="">-- Choose a District --</option>
                    {destinations.map(d => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div className="input-group" style={{ animation: 'saas-stagger-in 0.8s var(--primary-ease) forwards' }}>
                  <label>Total Budget (₹) <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="number" 
                    placeholder="e.g. 15000" 
                    value={budget} 
                    onChange={(e) => setBudget(e.target.value)}
                    className="planner-input"
                    min="0"
                  />
                </div>

                <div className="input-group" style={{ animation: 'saas-stagger-in 0.9s var(--primary-ease) forwards' }}>
                  <label>Start Date <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="date" 
                    value={startDate} 
                    onChange={(e) => setStartDate(e.target.value)}
                    className="planner-input"
                  />
                </div>
              </div>

              <div className="planner-row">
                <div className="input-group" style={{ animation: 'saas-stagger-in 1.0s var(--primary-ease) forwards' }}>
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

                <div className="input-group" style={{ animation: 'saas-stagger-in 1.1s var(--primary-ease) forwards' }}>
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

                <div className="input-group" style={{ animation: 'saas-stagger-in 1.2s var(--primary-ease) forwards' }}>
                  <label>Adults</label>
                  <input 
                    type="number" 
                    value={adults} 
                    onChange={(e) => setAdults(e.target.value)}
                    className="planner-input"
                    min="1"
                  />
                </div>

                <div className="input-group" style={{ animation: 'saas-stagger-in 1.3s var(--primary-ease) forwards' }}>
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

              <button className="plan-trip-btn saas-card-hover" onClick={handlePlanTrip}>
                Start Planning
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card">
        <section className="login-form">
          <header>
            <h2 className="form-title">{isLogin ? "Welcome Back" : "Create Account"}</h2>
            <p className="form-subtitle">
              {isLogin
                ? "Sign in to continue building your personalized itinerary."
                : "Register to create your travel profile."}
            </p>
          </header>

          <div className="auth-fields">
            {isLogin ? (
              <div className="auth-input-group">
                <div className="input-with-label">
                  <label>Username <span style={{ color: 'red' }}>*</span></label>
                  <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="input-with-label">
                  <label>Password <span style={{ color: 'red' }}>*</span></label>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            ) : (
              <div className="form-grid">
                <div className="input-with-label full-width">
                  <label>Username <span style={{ color: 'red' }}>*</span></label>
                  <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="input-with-label">
                  <label>Email <span style={{ color: 'red' }}>*</span></label>
                  <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="input-with-label">
                  <label>Phone <span style={{ color: 'red' }}>*</span></label>
                  <input
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="input-with-label full-width">
                  <label>Address <span style={{ color: 'red' }}>*</span></label>
                  <input
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
                <div className="input-with-label">
                  <label>Date of Birth <span style={{ color: 'red' }}>*</span></label>
                  <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
                </div>
                <div style={{ visibility: "hidden" }}>spacer</div>
                <div className="input-with-label">
                  <label>Password <span style={{ color: 'red' }}>*</span></label>
                  <input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="input-with-label">
                  <label>Confirm Password <span style={{ color: 'red' }}>*</span></label>
                  <input
                    placeholder="Confirm Password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            )}

            <button onClick={sendData} className="auth-submit" type="button">
              {isLogin ? "Sign In" : "Get Started"}
            </button>
          </div>

          <footer className="auth-switch">
            <div>
              {isLogin ? "New here?" : "Already have an account?"}
              <button
                type="button"
                className="auth-switch-btn"
                onClick={() => setIsLogin((prev) => !prev)}
              >
                {isLogin ? "Create an account" : "Sign in to your profile"}
              </button>
            </div>
            <div className="admin-access" style={{marginTop: '1.5rem', borderTop: '1px solid #eee', paddingTop: '1rem'}}>
              <p style={{fontSize: '0.85rem', color: '#64748b'}}>Are you an Admin?</p>
              <button 
                type="button" 
                className="auth-switch-btn" 
                style={{color: '#0d9488', fontWeight: '700'}}
                onClick={() => navigate("/admin-login")}
              >
                Admin Login
              </button>
            </div>
          </footer>
        </section>

        <aside className="right">
          <h1>
            Your Kerala
            <br />
            Adventure
            <br />
            Starts Here
          </h1>
          <p className="hero-note">
            Experience the God's Own Country with itineraries designed specifically for you.
          </p>
        </aside>
      </div>
    </div>
  );
}
