import { Link } from "react-router-dom";

function Test(props) {
  return (
    <div className="page-container">
      {/* Page Heading */}
      <div className="store-banner">
        <h2>🔥 Limited Time Amazon Deals</h2>
        <p>Exclusive discounts for registered members!</p>
      </div>

      {/* Main Content Card */}
      <div className="test-card">
        <h3>Member Profile & Special Offer</h3>
        <p>We verified your account details passed from the Home page:</p>
        
        <div className="prop-badge">
          Member Age: <strong>{props.age || 25} years old</strong>
        </div>

        <p className="deal-text">
          🎉 Based on your profile, you unlocked a <strong>15% Instant Discount</strong> on all electronic purchases today!
        </p>

        <Link to="/" className="hero-btn" style={{ marginTop: "15px", display: "inline-block" }}>
          Claim Offer on Store
        </Link>
      </div>
    </div>
  );
}

export default Test;