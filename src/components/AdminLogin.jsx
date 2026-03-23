import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../auth.css";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    setIsLoading(true);
    try {
      // Calling the specific adminLogin endpoint that queries the Admin table
      const res = await fetch("http://127.0.0.1:5000/adminLogin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        sessionStorage.setItem("isAdmin", "true");
        sessionStorage.setItem("userName", username); // Set the logged in admin's username
        alert("Admin login successful");
        navigate("/admin-dashboard");
      } else {
        alert(data.message || "Invalid admin credentials");
      }
    } catch {
      alert("Backend not running. Please start the server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card" style={{maxWidth: '450px'}}>
        <section className="login-form">
          <header>
            <h2 className="form-title">Admin Access</h2>
            <p className="form-subtitle">Enter your credentials to manage the hotel registry.</p>
          </header>

          <form className="auth-fields" onSubmit={handleLogin}>
            <div className="auth-input-group">
              <div className="input-with-label">
                <label>Admin Username <span style={{ color: 'red' }}>*</span></label>
                <input
                  placeholder="Admin Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="input-with-label">
                <label>Admin Password <span style={{ color: 'red' }}>*</span></label>
                <input
                  type="password"
                  placeholder="Admin Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <button className={`auth-submit ${isLoading ? 'loading' : ''}`} type="submit" disabled={isLoading}>
              {isLoading ? "Verifying..." : "Verify Identity"}
            </button>
          </form>

          <footer className="auth-switch">
            <button
              type="button"
              className="auth-switch-btn"
              onClick={() => navigate("/")}
              disabled={isLoading}
            >
              ← Back to User Login
            </button>
          </footer>
        </section>
      </div>
    </div>
  );
}
