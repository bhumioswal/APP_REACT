import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Explore The World In Style</h1>
          <p>Luxury travel experiences crafted specially for you.</p>
          <Link to="/packages">
            <button>Start Your Journey</button>
          </Link>
        </div>
      </section>

      <section className="services">
        <h2>Why Travel With Us?</h2>

        <div className="service-cards">
          <div className="card">
            <h3>Luxury Resorts</h3>
            <p>Experience 5-star comfort in breathtaking locations.</p>
          </div>

          <div className="card">
            <h3>Best Price Guarantee</h3>
            <p>Affordable packages without compromising quality.</p>
          </div>

          <div className="card">
            <h3>24/7 Support</h3>
            <p>We are with you at every step of your journey.</p>
          </div>
        </div>
      </section>

      <section className="destinations">
        <h2>Top Destinations</h2>

        <div className="destination-grid">
          <div className="box paris">
            <div className="overlay">
              <h3>Paris</h3>
              <p>The city of love & lights.</p>
            </div>
          </div>

          <div className="box maldives">
            <div className="overlay">
              <h3>Maldives</h3>
              <p>Crystal clear waters & luxury villas.</p>
            </div>
          </div>

          <div className="box dubai">
            <div className="overlay">
              <h3>Dubai</h3>
              <p>Modern luxury & desert adventures.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;