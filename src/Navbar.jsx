import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      {/* Amazon Logo */}
      <div className="nav-brand">
        <Link to="/" className="brand-logo">
          amazon<span className="brand-dot">.in</span>
        </Link>
      </div>

      {/* Search Bar */}
      <div className="nav-search">
        <input
          type="text"
          placeholder="Search Amazon.in..."
          className="search-input"
        />
        <button className="search-btn">🔍</button>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Store</Link>
        <Link to="/home">Home</Link>
        <Link to="/test">Test</Link>
        <Link to="/statevar">Counter</Link>
        <Link to="/" className="cart-badge">
          🛒 Cart <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;