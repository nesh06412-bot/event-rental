import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000";

function App() {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/equipment`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch equipment");
        }
        return response.json();
      })
      .then((data) => {
        setEquipment(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load equipment");
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">ER</div>
          <div>
            <h2>EventRent</h2>
            <span>Rental System</span>
          </div>
        </div>

        <nav>
          <a className="active" href="#dashboard">
            🏠 Dashboard
          </a>
          <a href="#equipment">🎥 Equipment</a>
          <a href="#bookings">📅 Bookings</a>
          <a href="#payments">💳 Payments</a>
          <a href="#customers">👥 Customers</a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#settings">⚙️ Settings</a>
          <a href="#logout">🚪 Logout</a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="welcome">Welcome back 👋</p>
            <h1>Event Rental Dashboard</h1>
          </div>

          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <strong>Admin</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        {/* Statistics */}
        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div>
              <span>Total Equipment</span>
              <h2>{equipment.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div>
              <span>Available</span>
              <h2>{equipment.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <div>
              <span>Active Bookings</span>
              <h2>0</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div>
              <span>Total Revenue</span>
              <h2>₹0</h2>
            </div>
          </div>
        </section>

        {/* Equipment */}
        <section className="equipment-section" id="equipment">
          <div className="section-header">
            <div>
              <h2>Available Equipment</h2>
              <p>Browse equipment available for your next event.</p>
            </div>

            <button className="primary-btn">+ Add Equipment</button>
          </div>

          {loading && (
            <div className="message">
              Loading equipment...
            </div>
          )}

          {error && (
            <div className="message error">
              {error}
            </div>
          )}

          {!loading && !error && equipment.length === 0 && (
            <div className="message">
              No equipment available.
            </div>
          )}

          <div className="equipment-grid">
            {equipment.map((item) => (
              <div className="equipment-card" key={item._id}>
                <div className="equipment-image">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                  ) : (
                    <span>🎥</span>
                  )}
                </div>

                <div className="equipment-info">
                  <span className="category">
                    {item.category || "Equipment"}
                  </span>

                  <h3>{item.name}</h3>

                  <p>
                    {item.description ||
                      "Professional event equipment available for rental."}
                  </p>

                  <div className="equipment-footer">
                    <strong>
                      ₹{item.price || item.rentalPrice || 0}
                    </strong>

                    <button>Rent Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;