import { Link } from "react-router-dom";

function Packages() {
  return (
    <div className="packages">
      <h1>Our Travel Packages</h1>

      <div className="package-grid">
        <div className="package-card">
          <h3>Paris Romantic Getaway</h3>
          <p>5 Nights | 4 Star Hotel | Sightseeing</p>
          <span>$1200</span>
          <Link to="/contact">
            <button>Book Now</button>
          </Link>
        </div>

        <div className="package-card">
          <h3>Maldives Luxury Escape</h3>
          <p>4 Nights | Water Villa | All Inclusive</p>
          <span>$1800</span>
          <Link to="/contact">
            <button>Book Now</button>
          </Link>
        </div>

        <div className="package-card">
          <h3>Dubai Adventure Tour</h3>
          <p>3 Nights | Desert Safari | Burj Khalifa</p>
          <span>$950</span>
          <Link to="/contact">
            <button>Book Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Packages;