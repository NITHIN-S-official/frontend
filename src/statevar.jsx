import { useState } from "react";
import { Link } from "react-router-dom";

function Statevar() {
  const [count, setCount] = useState(1);

  function plus() {
    setCount(count + 1);
  }

  function minus() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function zero() {
    setCount(0);
  }

  return (
    <div className="page-container">
      {/* Page Heading */}
      <div className="store-banner">
        <h2>🛒 Interactive Cart Manager</h2>
        <p>Demonstrating React State (<code>useState</code>) with real-time calculations.</p>
      </div>

      {/* Interactive Item Counter Card */}
      <div className="counter-box">
        <h3>Sample Product: iPhone 15 Pro</h3>
        <p className="price">Price: ₹1,34,900</p>
        
        <div className="quantity-controls">
          <p>Quantity:</p>
          <h2 className="counter-number">{count}</h2>
        </div>

        {/* Dynamic Total Price Calculation */}
        <p style={{ margin: "10px 0", fontWeight: "bold", color: "#111" }}>
          Subtotal: ₹{(count * 134900).toLocaleString("en-IN")}
        </p>

        {/* Control Buttons */}
        <div className="button-group">
          <button onClick={plus} className="btn">
            + Add 1
          </button>
          <button onClick={minus} className="btn">
            - Remove 1
          </button>
          <button onClick={zero} className="btn" style={{ backgroundColor: "#ff4d4d", color: "#fff", borderColor: "#cc0000" }}>
            Clear
          </button>
        </div>
      </div>

      <div style={{ marginTop: "25px" }}>
        <Link to="/" className="back-link">
          ← Return to Main Store Grid
        </Link>
      </div>
    </div>
  );
}

export default Statevar;