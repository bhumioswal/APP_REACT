import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">TravelPro</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/packages">Packages</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <Link to="/contact">
        <button className="nav-btn">Book Now</button>
      </Link>
    </nav>
  );
}

export default Navbar;