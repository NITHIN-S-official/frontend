import { Link } from "react-router-dom";

function Home() {
  // Sample featured categories for the Amazon-style cards
  const categories = [
    {
      id: 1,
      title: "Electronics & Gadgets",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
      linkText: "Shop Electronics",
    },
    {
      id: 2,
      title: "Latest Smartphones",
      img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80",
      linkText: "Explore Mobiles",
    },
    {
      id: 3,
      title: "Laptops & Workstations",
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
      linkText: "See Laptop Deals",
    },
    {
      id: 4,
      title: "Smartwatches & Accessories",
      img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&q=80",
      linkText: "View Wearables",
    },
  ];

  return (
    <div className="home-container">
      {/* Hero Banner Section */}
      <div className="hero-banner">
        <div className="hero-overlay">
          <h1>Great Indian Festival Deals</h1>
          <p>Up to 40% OFF on Top Electronics, Audio & Smart Devices</p>
          <Link to="/" className="hero-btn">
            Shop All Products Now
          </Link>
        </div>
      </div>

      {/* Amazon Category Cards Grid */}
      <div className="category-grid">
        {categories.map((item) => (
          <div key={item.id} className="category-card">
            <h3>{item.title}</h3>
            <div className="category-img-box">
              <img src={item.img} alt={item.title} />
            </div>
            <Link to="/" className="category-link">
              {item.linkText} →
            </Link>
          </div>
        ))}
      </div>

      {/* Promotional Deal Banner */}
      <div className="promo-section">
        <h2>Deals of the Day</h2>
        <p>Save big on top brands with exclusive limited-time pricing.</p>
        <Link to="/" className="promo-btn">
          Explore Deals Grid
        </Link>
      </div>
    </div>
  );
}

export default Home;